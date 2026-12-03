
genres = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"];


export default function MovieGenre(genres){
    return(
        <>
            <select>
                {genres.map((genre) => (
                    <option key={genre}>{genre}</option>
                ))}
            </select>
        </>
    )
}