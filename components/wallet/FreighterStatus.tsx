import { isConnected, setAllowed, getAddress } from '@stellar/freighter-api';
import { useEffect, useState } from 'react';

export default function FreighterStatus() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window === 'undefined') return; // Only run on client
      try {
        const connected = await isConnected();
        if (connected) {
          const address = await getAddress();
          setPublicKey(typeof address === 'string' ? address : address.address);
        }
      } catch (e) {
        setError('Error checking Freighter connection');
      }
    };
    checkConnection();
  }, []);

  const handleConnect = async () => {
    try {
      await setAllowed();
      const address = await getAddress();
      setPublicKey(typeof address === 'string' ? address : address.address);
      setError(null);
    } catch (e) {
      setError('No se pudo conectar con Freighter');
    }
  };

  return (
    <div>
      {publicKey ? (
        <div>Connected: {publicKey}</div>
      ) : (
        <button onClick={handleConnect}>Conectar Freighter</button>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
