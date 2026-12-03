
const genres = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"];


export default function MovieGenre(){
    return(
        <>
            <select className="genre-select">
                {genres.map((genre, id) => (
                    <option key={id}>{genre}</option>
                ))}
            </select>
        </>
    )
}