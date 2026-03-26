import { useEffect, useState } from "react";
import { isConnected, requestAccess } from "@stellar/freighter-api";

let address: string;

let addressLookup = (async () => {
  const connected = await isConnected();
  if (connected.isConnected) {
    const result = await requestAccess();
    if (!result.error) {
      return result.address;
    }
  }
  return null;
})();

// returning the same object identity every time avoids unnecessary re-renders
const addressObject = {
  address: '',
  displayName: '',
};

const addressToHistoricObject = (address: string) => {
  addressObject.address = address;
  addressObject.displayName = `${address.slice(0, 4)}...${address.slice(-4)}`;
  return addressObject
};

/**
 * Returns an object containing `address` and `displayName` properties, with
 * the address fetched from Freighter in a render-friendly way.
 *
 * Before the address is fetched, returns null.
 *
 * Caches the result so that the Freighter lookup only happens once, no matter
 * how many times this hook is called.
 *
 * NOTE: This does not update the return value if the user changes their
 * Freighter settings; they will need to refresh the page.
 */
export function useAccount(): typeof addressObject | null {
  const [, setLoading] = useState(address === undefined);

  useEffect(() => {
    if (address !== undefined) return;

    addressLookup
      .then(addr => { if (addr) address = addr })
      .finally(() => { setLoading(false) });
  }, []);

  if (address) return addressToHistoricObject(address);

  return null;
}
