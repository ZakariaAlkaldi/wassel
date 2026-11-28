import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { PageContainer } from "../components/layout/PageContainer";
import { OrdersList } from "../components/orders/OrdersList";
import { OrdersPagination } from "../components/orders/OrdersPagination";
import { OrdersResultsSummary } from "../components/orders/OrdersResultsSummary";
import { OrdersTable } from "../components/orders/OrdersTable";
import { OrdersToolbar } from "../components/orders/OrdersToolbar";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingState } from "../components/ui/LoadingState";
import { getOrders } from "../services/ordersService";
import type {
  AmountSortOption,
  DateSortOption,
  Order,
} from "../types/order";
import { filterOrdersByCustomer } from "../utils/orderFilters";
import { sortOrders } from "../utils/orderSorting";
import {
  DESKTOP_PAGE_SIZE,
  MOBILE_PAGE_SIZE,
  paginate,
} from "../utils/pagination";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeToDesktop(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);

  return () => mediaQuery.removeEventListener("change", callback);
}

function getIsDesktop(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getIsDesktopSnapshot(): boolean {
  return true;
}

function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeToDesktop,
    getIsDesktop,
    getIsDesktopSnapshot,
  );
}

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [query, setQuery] = useState("");
  const [dateSort, setDateSort] = useState<DateSortOption>("newest");
  const [amountSort, setAmountSort] = useState<AmountSortOption>("none");
  const [page, setPage] = useState(1);

  const isDesktop = useIsDesktop();
  const pageSize = isDesktop ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE;

  useEffect(() => {
    let isActive = true;

    getOrders()
      .then((loadedOrders) => {
        if (!isActive) return;
        setOrders(loadedOrders);
        setError(null);
        setIsLoading(false);
      })
      .catch((loadError: unknown) => {
        if (!isActive) return;
        setOrders([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "تعذّر تحميل الطلبات. يرجى المحاولة مرة أخرى.",
        );
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  const filteredOrders = useMemo(
    () => filterOrdersByCustomer(orders, query),
    [orders, query],
  );

  const sortedOrders = useMemo(
    () => sortOrders(filteredOrders, dateSort, amountSort),
    [filteredOrders, dateSort, amountSort],
  );

  const pagination = useMemo(
    () => paginate(sortedOrders, page, pageSize),
    [sortedOrders, page, pageSize],
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleDateSortChange = (value: DateSortOption) => {
    setDateSort(value);
    setPage(1);
  };

  const handleAmountSortChange = (value: AmountSortOption) => {
    setAmountSort(value);
    setPage(1);
  };

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    setReloadKey((currentKey) => currentKey + 1);
  };

  const hasQuery = query.trim().length > 0;
  const hasResults = sortedOrders.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Header />

      <main className="flex-1 py-5 md:py-6">
        <PageContainer>
          <div className="space-y-4 md:space-y-5">
            <OrdersToolbar
              query={query}
              onQueryChange={handleQueryChange}
              dateSort={dateSort}
              onDateSortChange={handleDateSortChange}
              amountSort={amountSort}
              onAmountSortChange={handleAmountSortChange}
            />

            <div>
              {isLoading ? (
                <>
                  <div className="hidden overflow-hidden rounded-xl border border-line bg-surface shadow-card md:block">
                    <LoadingState variant="desktop" />
                  </div>
                  <div className="md:hidden">
                    <LoadingState variant="mobile" />
                  </div>
                </>
              ) : error ? (
                <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                  <ErrorState message={error} onRetry={handleRetry} />
                </div>
              ) : !hasResults ? (
                <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                  <EmptyState hasQuery={hasQuery} />
                </div>
              ) : (
                <>
                  <div className="hidden overflow-hidden rounded-xl border border-line bg-surface shadow-card md:block">
                    <OrdersTable orders={pagination.items} />
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
                      <OrdersResultsSummary
                        variant="desktop"
                        total={sortedOrders.length}
                        rangeStart={pagination.rangeStart}
                        rangeEnd={pagination.rangeEnd}
                      />
                      <OrdersPagination
                        variant="desktop"
                        page={pagination.page}
                        totalPages={pagination.totalPages}
                        onPageChange={setPage}
                      />
                    </div>
                  </div>

                  <div className="space-y-4 md:hidden">
                    <OrdersResultsSummary
                      variant="mobile"
                      total={sortedOrders.length}
                      rangeStart={pagination.rangeStart}
                      rangeEnd={pagination.rangeEnd}
                    />
                    <OrdersList orders={pagination.items} />
                    <OrdersPagination
                      variant="mobile"
                      page={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={setPage}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
