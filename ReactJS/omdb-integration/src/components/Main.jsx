import { useState, useEffect, useRef } from "react";
import axios from "axios";

//components
import MovieModal from "./MovieModal";

//api
const api = "https://www.omdbapi.com/?";

//api key
const apiKey = "apikey=18eaeb4f";

const Main = () => {
    const [name, setName] = useState("");
    const [movies, setMovies] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState("");
    const [selectedId, setSelectedId] = useState(null);
    const [movieDetails, setMovieDetails] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [detailsError, setDetailsError] = useState("");
    const detailRequest = useRef(null);

    //modal
    const [show, setShow] = useState(false);

    //pagination
    const [totalResults, setTotalResults] = useState(0);
    const [numberOfPages, setNumberOfPages] = useState();
    const [currentPage, setCurrentPage] = useState();

    const getNumberOfPages = () => {
        if (totalResults % 10 > 0) {
            const numberOfpages = parseInt(totalResults / 10 + 1);
            setNumberOfPages(numberOfpages);
            return;
        }
        const numberOfpages = parseInt(totalResults / 10);
        setNumberOfPages(numberOfpages);
    };

    //modal config
    const hideModal = () => {
        detailRequest.current?.abort();
        detailRequest.current = null;
        setShow(false);
        setMovieDetails(null);
        setDetailsLoading(false);
        setDetailsError("");
    };

    const handleClose = () => {
        hideModal();
    };

    //get response from API
    const getInfo = async (pageNumber) => {
        setSearchLoading(true);
        setSearchError("");

        try {
            const page = pageNumber || 1;
            const res = await axios.get(
                api +
                apiKey +
                `&s=${encodeURIComponent(name)}` +
                "&type=movie" +
                `&page=${page}`
            );

            if (res.data.Response === "False") {
                setMovies([]);
                setTotalResults(0);
                setSearchError(res.data.Error || "No movies found.");
                return;
            }

            setMovies(res.data.Search || []);
            setTotalResults(Number(res.data.totalResults) || 0);
            if (!pageNumber) {
                setCurrentPage(1);
            }
        } catch (error) {
            setSearchError(
                error instanceof Error ? error.message : "Unable to search movies."
            );
        } finally {
            setSearchLoading(false);
        }
    };

    //get details
    const getDetails = (e, id) => {
        e.preventDefault();

        detailRequest.current?.abort();
        const controller = new AbortController();
        detailRequest.current = controller;
        setSelectedId(id);
        setMovieDetails(null);
        setDetailsError("");
        setDetailsLoading(true);
        setShow(true);

        axios
            .get(api + apiKey + `&i=${id}`, { signal: controller.signal })
            .then((res) => {
                if (res.data.Response === "False") {
                    throw new Error(res.data.Error || "Unable to load movie details.");
                }
                setMovieDetails(res.data);
            })
            .catch((error) => {
                if (!axios.isCancel(error)) {
                    setDetailsError(
                        error instanceof Error
                            ? error.message
                            : "Unable to load movie details."
                    );
                }
            })
            .finally(() => {
                if (detailRequest.current === controller) {
                    detailRequest.current = null;
                    setDetailsLoading(false);
                }
            });
    };

    //submit the title entered
    const handleSubmit = (e) => {
        e.preventDefault();
        getInfo();
    };

    //getnumberOFpageseffect
    useEffect(() => {
        getNumberOfPages();
    });

    useEffect(() => () => detailRequest.current?.abort(), []);

    const pages = [];

    for (let i = 1; i <= numberOfPages; i++) {
        pages.push(
            <p key={i} onClick={(e) => goTo(i)}>
                {i}
            </p>
        );
    }

    const goTo = (pageNumber) => {
        setCurrentPage(pageNumber);
        getInfo(pageNumber);
        window.scrollTo(0, 0);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className='searchBar'>
                    <label htmlFor='name'></label>
                    <input
                        type='text'
                        name='name'
                        placeholder='movie name'
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button
                        type='submit'
                        disabled={searchLoading}
                    >
                        {searchLoading && (
                            <span className='search-spinner' aria-hidden='true' />
                        )}
                        {searchLoading ? "Searching..." : "Search"}
                    </button>
                </div>
            </form>

            {searchError && (
                <p className='search-error' role='alert'>
                    {searchError}
                </p>
            )}

            {movies ? (
                <div className='movies'>
                    {movies.map((movie) => (
                        <div key={movie.imdbID} className='movie'>
                            <img src={movie.Poster} alt='' />
                            <div className='movie-title'>
                                <p>{movie.Title}</p>
                            </div>
                            <button
                                className='movie-detailsBtn'
                                onClick={(e) => getDetails(e, movie.imdbID)}
                            >
                                Details
                            </button>

                            {/* modal */}
                            {selectedId === movie.imdbID && show ? (
                                <MovieModal
                                    movieInfo={movieDetails}
                                    initialMovie={movie}
                                    loading={detailsLoading}
                                    error={detailsError}
                                    handleClose={handleClose}
                                />
                            ) : (
                                <div className='modal display-none'></div>
                            )}
                        </div>
                    ))}
                </div>
            ) : null}

            {numberOfPages ? (
                <div className='pages'>
                    {/* if prev page is 0 it wont show */}
                    {currentPage - 1 === 0 ? null : (
                        <b onClick={(e) => goTo(currentPage - 1)}>{currentPage - 1}</b>
                    )}
                    <b onClick={(e) => goTo(currentPage)} className='actualPage'>
                        {currentPage}
                    </b>
                    <b onClick={(e) => goTo(currentPage + 1)}>{currentPage + 1}</b>
                </div>
            ) : null}
        </div>
    );
};

export default Main;