import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../Common/Header';
import Footer from '../Common/Footer';

function SearchReuslts() {
    // doramon
    let q = useLocation().search.split("=")[1];
    console.log(q);

    let [query, setQuery] = useState("");

    let [searchdata, setSearchData] = useState([]);

    async function FetchAnimes() {
        fetch(`https://api.jikan.moe/v4/anime?q=${query}`).then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setSearchData(data["data"])
        })
    }

    useEffect(() => {
        if (q) {
            setQuery(q);
        }
    }, [q])

    useEffect(() => {
        if (query) {
            setQuery(query);
            FetchAnimes();
        }
    }, [query])

    return (
        <div>
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                {/* Header Area Start */}

                <Header />
                {/* Header Area end */}
                <div className="page-content">
                    {/* Anime Listing Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-xxl-12">
                                    <p className="sm-title mb-40">154 items</p>
                                    <div className="row">

                                        {searchdata.map((value, index) => {
                                            return (
                                                <>

                                                    <div className="col-md-3 col-sm-6 mb-40">
                                                        <div className="card st-2 m-0">
                                                            <div className="img-block mb-20">
                                                                <img src={value.images.webp.large_image_url} alt />
                                                                <a href="movie-detail.html" className="cus-btn light">
                                                                    Stream Now
                                                                    <i className="far fa-play" />
                                                                </a>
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

export default SearchReuslts
