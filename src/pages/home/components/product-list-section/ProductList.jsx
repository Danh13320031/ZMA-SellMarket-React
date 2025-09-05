import { useEffect, useState } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Box, Grid, useLocation, useNavigate } from "zmp-ui";
import ProductCard from "../../../../components/card/ProductCard";
import Pagination from "../../../../components/pagination/Pagination";
import SectionTitle from "../../../../components/section-title/SectionTitle";
import productService from "../../../../services/product-service";

ProductList.propTypes = {};

function ProductList(props) {
  const [allProductList, setAllProductList] = useState([]);
  const [dataProductList, setDataProductList] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();
  const currentPageFromUrl = parseInt(
    new URLSearchParams(location.search).get("page") || "1"
  );

  const [filter, setFilter] = useState({
    page: currentPageFromUrl,
    per_page: 6,
  });

  useEffect(() => {
    setFilter((prevFilter) => ({
      ...prevFilter,
      page: currentPageFromUrl,
    }));
  }, [currentPageFromUrl]);

  const handlePageChange = (page) => {
    const currentSearchParams = new URLSearchParams(location.search);
    currentSearchParams.set("page", page.toString());

    navigate(`${location.pathname}?${currentSearchParams.toString()}`);
  };

  useEffect(() => {
    const getProductList = async () => {
      try {
        setLoading(true);

        const res = await productService.getAll();
        const data = res.data;
        setAllProductList(data);

        const calculatedTotalPage = Math.ceil(data.length / filter.per_page);
        setTotalPage(calculatedTotalPage);

        const startIndex = (filter.page - 1) * filter.per_page;
        const endIndex = startIndex + filter.per_page;
        setDataProductList(data.slice(startIndex, endIndex));
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getProductList();
  }, [filter]);

  return (
    <section className="home-section product-list-section">
      <SectionTitle
        title="Danh sách sản phẩm"
        classSection="product-list-title"
      />

      {!loading && dataProductList.length > 0 ? (
        <Box className="product-list-section-list">
          {dataProductList.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              price={item.price}
            />
          ))}
        </Box>
      ) : (
        <Grid
          columnCount={3}
          columnSpacing={2}
          rowSpacing={2}
          className="product-list-section-skeleton"
        >
          {dataProductList.map((item) => (
            <Box className="product-list-skeleton-item">
              <SkeletonTheme
                baseColor="var(--skeleton-base-color)"
                highlightColor="var(--skeleton-highlight-color)"
              >
                <Skeleton height={100} />
                <Skeleton height={10} />
                <Skeleton height={20} />
              </SkeletonTheme>
            </Box>
          ))}
        </Grid>
      )}

      {totalPage > 1 && (
        <Pagination
          totalPage={totalPage}
          currentPage={filter.page}
          handlePageChange={handlePageChange}
        />
      )}
    </section>
  );
}

export default ProductList;
