import { getAverage } from "../../helpers";
export default function MyListSummary({ selectedMovies }) {
  const avgRating = getAverage(selectedMovies.map((m) => m.vote_average));
    const avgUseRating = getAverage(selectedMovies.map((m) => m.userRating));
  const avgDuration = getAverage(selectedMovies.map((m) => m.runtime));

  return (
    <div className="card mb-2">
      <div className="card-body">
        <h5>Listeye [{selectedMovies.length}] Dizi Eklendi</h5>
        <div>
          <p>
            <i className="bi bi-star-fill text-warning me-2"></i>
            <span>{avgRating.toFixed(2)}</span>
          </p>
            <p>
            <i className="bi bi-stars text-warning me-2"></i>
            <span>{avgUseRating.toFixed(2)}</span>
          </p>
          <p>
            <i className="bi bi-hourglass-split text-warning me-2"></i>
            <span>{avgDuration.toFixed(0)} dk</span>
          </p>
        </div>
      </div>
    </div>
  );
}
