import { useCallback, useState } from "react"

export const usePagination = (loadCb: () => any, incrementCb: () => any, options: { part: number, items: any[], can_more: boolean, loading: boolean }, deps: Array<any> = []) => {
    const loadOrders = useCallback(() => {
        if (options.part !== 1) {
            if (options.part === 0 && !options.items.length) {
                loadCb()
            } else if (options.can_more) {
                loadCb()
            }
            return
        }
                
    }, [options.part, options.can_more, options.items, ...deps])

    const loadMore = useCallback(() => {
        console.log(`can more ${options.can_more} length: ${options.items.length} loading:${options.loading}`);
        
        if (options.can_more && options.items.length, !options.loading) {
            incrementCb()
        }
    }, [options.can_more, options.items, options.loading, ...deps])

    return [loadOrders, loadMore]
}