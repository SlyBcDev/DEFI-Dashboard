"use client";

import { useWallet } from "@/components/WalletProvider";

export default function Home() {
  const { connect, disconnect, isConnected, address } = useWallet();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">DeFi Dashboard</h1>
      {isConnected ? (
        <div className="text-center">
          <p className="mb-4">Connected with address:</p>
          <p className="font-mono bg-gray-800 p-2 rounded-lg mb-4">{address}</p>
          <button
            onClick={disconnect}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={connect}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Connect Wallet
        </button>
      )}
    </main>
  );
}