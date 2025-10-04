"use client";

import { useState, createContext, useContext, ReactNode, useEffect } from "react";
import { AlchemyProvider } from "@alchemy/aa-alchemy";
import { LightSmartContractAccount, getDefaultEntryPointAddress } from "@alchemy/aa-core";
import { EthersProviderAdapter } from "@alchemy/aa-ethers";
import { Network as AlchemyNetwork } from "alchemy-sdk";
import { Chain, Transport, http } from "viem";
import { sepolia } from "viem/chains";

type WalletContextType = {
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  isConnected: boolean;
  address?: string;
  provider?: AlchemyProvider;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};

const chain: Chain = sepolia;

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [provider, setProvider] = useState<AlchemyProvider | undefined>(undefined);
  const [address, setAddress] = useState<string | undefined>(undefined);

  const connect = async () => {
    const alchemyApiKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY;
    if (!alchemyApiKey) {
      console.error("Alchemy API Key is not set.");
      return;
    }

    const rpcTransport: Transport = http(`https://eth-sepolia.g.alchemy.com/v2/${alchemyApiKey}`);

    const alchemyProvider = new AlchemyProvider({
      apiKey: alchemyApiKey,
      chain,
      rpcUrl: `https://eth-sepolia.g.alchemy.com/v2/${alchemyApiKey}`,
    }).withAlchemyEnhancedApis(new EthersProviderAdapter({
        alchemy: {
            apiKey: alchemyApiKey,
            network: AlchemyNetwork.ETH_SEPOLIA
        },
        // This is the smart account provider, which will be used to sign transactions
        provider: new LightSmartContractAccount({
            chain,
            entryPointAddress: getDefaultEntryPointAddress(chain),
            transport: rpcTransport,
            factoryAddress: "0x0000000000400CdFef5E2714E63d8040b700BC24", // Light Account Factory
            owner: window.ethereum,
        }),
    }));

    setProvider(alchemyProvider);
    const userAddress = await alchemyProvider.getAddress();
    setAddress(userAddress);

    // Save user address to the database
    try {
      await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ address: userAddress }),
      });
    } catch (error) {
      console.error("Failed to save user to the database", error);
    }
  };

  const disconnect = async () => {
    if (provider) {
      await provider.disconnect();
      setProvider(undefined);
      setAddress(undefined);
    }
  };

  useEffect(() => {
    if (provider) {
        provider.getAddress().then(setAddress).catch(() => {
            setProvider(undefined);
            setAddress(undefined);
        });
    }
  }, [provider]);

  return (
    <WalletContext.Provider
      value={{
        connect,
        disconnect,
        isConnected: !!provider,
        address,
        provider,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};