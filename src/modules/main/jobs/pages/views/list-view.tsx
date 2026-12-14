import ListItem from "../../components/list-item";
import { usePagination } from "../../hooks/usePagination";
import Pagination from "@/components/pagination";
import { useGetJobs } from "../../hooks/useGetJobs";

const ListView = () => {
  const { data } = useGetJobs();
  const { currentPage, handleNextPage, handlePrevPage } = usePagination();

  return (
    <div className="space-y-2 rounded-md p-1 md:p-4  overflow-y-auto">
      <div className="grid md:grid-cols-2 gap-2 w-full">
        {data?.data.map((job) => (
          <ListItem key={job.id} job={job} />
        ))}
      </div>

      {data?.data.length === 10 && (
        <Pagination
          currentPage={currentPage}
          handleNextPage={handleNextPage}
          handlePrevPage={handlePrevPage}
        />
      )}
    </div>
  );
};

export default ListView;
