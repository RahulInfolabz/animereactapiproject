import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import { Link } from 'react-router-dom';

function Animes() {

    // https://api.jikan.moe/v4/anime
    let [animes, setAnimes] = useState([]);
    let [topanimes, setTopAnimes] = useState([]);

    async function FetchAnimes() {
        fetch("https://api.jikan.moe/v4/anime").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setAnimes(data["data"]);
        })
    }


    async function FetchTopAnimes() {
        fetch("https://api.jikan.moe/v4/top/anime").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setTopAnimes(data["data"]);
        })
    }

    useEffect(() => {
        FetchAnimes();
        FetchTopAnimes();
    }, [])

    return (
        <div>
            <div id="main-wrapper" className="main-wrapper overflow-hidden">

                <Header />

                <div className="page-content">
                    {/* Anime Listing Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-xxl-3">
                                    <div className="row">
                                        <div className="col-xxl-12 col-xl-8">
                                            <div className="top-anime mb-12">
                                                <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                                                <div className="row">

                                                    {topanimes.map((value, index) => {
                                                        return (
                                                            <>

                                                                <div className="col-xxl-12 col-md-6">
                                                                    <a href="movie-detail.html" className="anime-card mb-12">
                                                                        <img src={value.images.webp.large_image_url} width={"80px"} alt />
                                                                        <div className="text-block">
                                                                            <div className="sm-title">
                                                                                <h6 className="color-white">{value.title_english}</h6>
                                                                                <p className="color-medium-gray sm sec">Episodes : {value.episodes}</p>
                                                                            </div>
                                                                            <ul className="tag unstyled">
                                                                                <li>{value.genres[0].name}</li>
                                                                                <li>{value.year}</li>
                                                                                <li>EPS- {value.episodes}</li>
                                                                                <li className="icon"><i className="fas fa-star" /></li>
                                                                                <li>
                                                                                    {value.score}
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </a>
                                                                </div>

                                                            </>
                                                        )
                                                    })}
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                <div className="col-xxl-9">
                                    <p className="sm-title mb-40">154 items</p>
                                    <div className="row">

                                        {animes.map((value, index) => {
                                            return (
                                                <>

                                                    <div className="col-md-4 col-sm-6 mb-40">
                                                        <div className="card st-2 m-0">
                                                            <div className="img-block mb-20">
                                                                <img src={value.images.webp.large_image_url} alt />
                                                                <Link to={`/animedetails/${value.mal_id}`} className="cus-btn light">
                                                                    Stream Now
                                                                    <i className="far fa-play" />
                                                                </Link>
                                                            </div>
                                                            <div className="content">
                                                                <h4 className="h-24 color-white bold">{value.title_english}</h4>
                                                                <ul className="tag unstyled">
                                                                    <li>{value.genres[0].name}</li>
                                                                    <li>{value.year}</li>
                                                                    <li>{value.duration}</li>
                                                                    <li className="icon"><i className="fas fa-star" /></li>
                                                                    <li>{value.score}</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )
                                        })}

                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Anime Listing Area end */}
                </div>

                <Footer />
            </div>


        </div>
    )
}

export default Animes
