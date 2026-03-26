"use client";
import React, { useEffect, useState } from "react";
import { isConnected, setAllowed, getAddress } from "@stellar/freighter-api";

function isFreighterAvailable() {
  if (typeof window === "undefined") return false;
  const win = window as any;
  const hasFreighterApi = typeof win.freighterApi !== "undefined";
  const hasFreighterLegacy = typeof win.freighter !== "undefined";
  // Diagnóstico
  const freighterProps = Object.keys(win).filter(k => k.toLowerCase().includes("freighter"));
  console.log("[Freighter] Props:", freighterProps);
  return hasFreighterApi || hasFreighterLegacy;
}

export default function ConnectFreighterButton() {
  const [isAvailable, setIsAvailable] = useState(false);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Espera a que la extensión se inyecte
    const checkFreighter = async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      setIsAvailable(isFreighterAvailable());
    };
    checkFreighter();

    // Listener al evento de carga de Freighter
    const handleFreighterLoad = () => {
      console.log("Freighter loaded event fired");
      setIsAvailable(isFreighterAvailable());
    };
    window.addEventListener("freighter:loaded", handleFreighterLoad);
    return () => {
      window.removeEventListener("freighter:loaded", handleFreighterLoad);
    };
  }, []);

  const handleConnect = async () => {
    setError(null);
    try {
      let connected = await isConnected();
      if (!connected) {
        await setAllowed();
        connected = await isConnected();
      }
      if (!connected) throw new Error("Freighter wallet is not installed or connected");
      const address = await getAddress();
      setPublicKey(typeof address === "string" ? address : address.address);
    } catch (e: any) {
      setError(e.message || "Error connecting to Freighter");
    }
  };

  if (!isAvailable) {
    return <div style={{color:'red'}}>Freighter no detectado. ¿Está instalada y habilitada?</div>;
  }

  return (
    <div>
      {publicKey ? (
        <div style={{color:'green'}}>Conectado: {publicKey}</div>
      ) : (
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleConnect}>
          Conectar Freighter
        </button>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
