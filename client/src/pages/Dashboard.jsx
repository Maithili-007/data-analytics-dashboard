import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import RevenueChart from '../components/charts/RevenueChart';
import CategoryChart from '../components/charts/CategoryChart';
import StatusChart from '../components/charts/StatusChart';
import TopProductsChart from '../components/charts/TopProductsChart';
import UserGrowthChart from '../components/charts/UserGrowthChart';

const initialFilters = {
  startDate: '',
  endDate: '',
  category: '',
  status: '',
};

const Dashboard = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const [revenueData, setRevenueData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [topProductsData, setTopProductsData] = useState([]);
  const [userGrowthData, setUserGrowthData] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  const buildQueryParams = (filterObj) => {
    const params = new URLSearchParams();
    Object.entries(filterObj).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    return params.toString();
  };

  const fetchAnalytics = useCallback(async (filterObj) => {
    setLoading(true);
    setErrors({});
    const query = buildQueryParams(filterObj);
    const qs = query ? `?${query}` : '';

    const endpoints = [
      { key: 'revenue', url: `/analytics/revenue-trend${qs}`, setter: setRevenueData },
      { key: 'category', url: `/analytics/sales-by-category${qs}`, setter: setCategoryData },
      { key: 'status', url: `/analytics/orders-by-status${qs}`, setter: setStatusData },
      { key: 'topProducts', url: `/analytics/top-products${qs}`, setter: setTopProductsData },
    ];

    if (isAdmin) {
      endpoints.push({
        key: 'userGrowth',
        url: `/analytics/user-growth${qs}`,
        setter: setUserGrowthData,
      });
    }

    const results = await Promise.allSettled(
      endpoints.map(({ url }) => api.get(url))
    );

    const newErrors = {};
    results.forEach((result, index) => {
      const { key, setter } = endpoints[index];
      if (result.status === 'fulfilled') {
        setter(result.value.data);
      } else {
        newErrors[key] = result.reason?.response?.data?.message || 'Failed to load';
        setter([]);
      }
    });

    setErrors(newErrors);
    setLoading(false);
  }, [isAdmin]);

  useEffect(() => {
    fetchAnalytics(appliedFilters);
  }, [fetchAnalytics, appliedFilters]);

  const handleApply = () => {
    setAppliedFilters({ ...filters });
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  return (
    <div className="page-wrapper">
      <Header />

      <main className="dashboard-container dashboard-main">
        {/* Welcome Banner */}
        <div className="welcome-section">
          <h2 className="welcome-title">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h2>
          <p className="welcome-subtitle">
            Here&apos;s your e-commerce analytics overview
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onApply={handleApply}
          onReset={handleReset}
        />

        {/* Charts Grid */}
        {loading ? (
          <div className="chart-grid">
            {[...Array(isAdmin ? 5 : 4)].map((_, i) => (
              <div key={i} className="chart-card skeleton-card">
                <div className="skeleton-header">
                  <div className="skeleton-icon"></div>
                  <div className="skeleton-text"></div>
                </div>
                <div className="skeleton-body"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="chart-grid">
            <div className="chart-card">
              <div className="chart-card-header">
                <span className="chart-card-icon">📈</span>
                <h3 className="chart-card-title">Revenue Trend</h3>
              </div>
              <div className="chart-body">
                {errors.revenue ? (
                  <div className="chart-error">{errors.revenue}</div>
                ) : (
                  <RevenueChart data={revenueData} />
                )}
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <span className="chart-card-icon">📦</span>
                <h3 className="chart-card-title">Sales by Category</h3>
              </div>
              <div className="chart-body">
                {errors.category ? (
                  <div className="chart-error">{errors.category}</div>
                ) : (
                  <CategoryChart data={categoryData} />
                )}
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <span className="chart-card-icon">�</span>
                <h3 className="chart-card-title">Orders by Status</h3>
              </div>
              <div className="chart-body">
                {errors.status ? (
                  <div className="chart-error">{errors.status}</div>
                ) : (
                  <StatusChart data={statusData} />
                )}
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <span className="chart-card-icon">🏆</span>
                <h3 className="chart-card-title">Top 5 Products</h3>
              </div>
              <div className="chart-body">
                {errors.topProducts ? (
                  <div className="chart-error">{errors.topProducts}</div>
                ) : (
                  <TopProductsChart data={topProductsData} />
                )}
              </div>
            </div>

            {isAdmin && (
              <div className="chart-card chart-grid-full">
                <div className="chart-card-header">
                  <span className="chart-card-icon">👥</span>
                  <h3 className="chart-card-title">User Growth</h3>
                </div>
                <div className="chart-body">
                  {errors.userGrowth ? (
                    <div className="chart-error">{errors.userGrowth}</div>
                  ) : (
                    <UserGrowthChart data={userGrowthData} />
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      
    </div>
  );
};

export default Dashboard;
