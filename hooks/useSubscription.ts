import * as React from 'react'
import * as SorobanClient from '@stellar/stellar-sdk'

/**
 * Subscribe to events for a given topic from a given contract.
 *
 * NOTE: This is a placeholder (no server logic). It keeps the same API
 * as the example hook so you can wire it later.
 */
export function useSubscription(
  _contractId: string,
  _topic: string,
  _onEvent: (event: SorobanClient.rpc.Api.EventResponse) => void,
  _pollInterval = 5000
) {
  React.useEffect(() => {
    // Intentionally no-op. Add server polling when you are ready.
    return () => {}
  }, [_contractId, _topic, _onEvent, _pollInterval])
}
