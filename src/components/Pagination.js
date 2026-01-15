
import { useContext } from "react"
import { PostContext } from "../context/PostContext"

const Pagination = () => {
  const { currentPage, totalPages, setCurrentPage } = useContext(PostContext)
    const getVisiblePages = () => {
        let start =  Math.max(currentPage - 1 ,1)
        let end = start + 2;
        if(end > totalPages) {
            end = totalPages;
            start = Math.max(end - 2, 1)
        }
        const pages = [];
        for(let i = start; i <= end; i++) {
            pages.push(i)
        }
        return pages

    }

    return (
        <div className="pagination">
            <button
            disabled= {currentPage === 1}
            onClick={() => setCurrentPage(currentPage-1)}
            >
                {"<<<"}
            </button>
            {getVisiblePages().map(page => (
                <button
                key={page}
                onClick={()=> setCurrentPage(page)}
                className={currentPage === page ? "active" : ""}
                >
                    {page}
                </button>
            ))}
            <button 
             onClick={() => setCurrentPage(currentPage+1)}
             disabled = {currentPage === totalPages}
             >
                {">>>"}
             </button>

        </div>
    )
}

export default Pagination;