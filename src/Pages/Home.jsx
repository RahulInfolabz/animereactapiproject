import React, { useEffect, useState } from 'react'
import Footer from '../Common/Footer'
import Header from '../Common/Header'
import Slider from "react-slick";


function Home() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    // https://api.jikan.moe/v4/genres/anime
    let [genresanime, setGenresAnime] = useState([]);
    let [genresmanga, setGenresManga] = useState([]);
    let [topanime, setTopAnime] = useState([]);
    let [topmanga, setTopManga] = useState([]);


    async function FetchGenresAnime() {
        fetch("https://api.jikan.moe/v4/genres/anime").then((response) => {
            return response.json();
        }).then((data) => {
            setGenresAnime(data["data"].slice(0, 8));
        })
    }

    async function FetchGenresManga() {
        //https://api.jikan.moe/v4/genres/manga
        fetch("https://api.jikan.moe/v4/genres/manga").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setGenresManga(data["data"].slice(8, 16));
        })
    }


    async function FetchTopsAnime() {
        //https://api.jikan.moe/v4/top/anime
        fetch("https://api.jikan.moe/v4/top/anime").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setTopAnime(data["data"]);
        })
    }



    async function FetchTopsManga() {
        //https://api.jikan.moe/v4/top/anime
        fetch("https://api.jikan.moe/v4/top/manga").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setTopManga(data["data"]);
        })
    }



    useEffect(() => {
        FetchGenresManga();
        FetchGenresAnime();
        FetchTopsAnime();
        // FetchTopsManga();
    }, []);


    return (
        <div>
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                {/* Header Area Start */}
                <Header />
                {/* Header Area end */}
                {/* Hero Banner start */}
                <div className="hero-banner-1 p-40">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xxl-8 mb-30 mb-xxl-0">
                                <div className="anime-card ">
                                    <div className="content">
                                        <img src="assets/media/logo/logo-1.png" className="logo" alt />
                                        <h2 className="h-40 bold color-white mb-16">Demon Slayer: <br /> Kimetsu no Yaiba</h2>
                                        <ul className="tag unstyled mb-16">
                                            <li>18+</li>
                                            <li>HD</li>
                                            <li>2029</li>
                                            <li>Anime</li>
                                            <li>1hr 45m</li>
                                        </ul>
                                        <p className="color-white mb-32"><b className="color-medium-gray">Starting:</b> Natsuki Hanae, Akari Kito, Hiro Shimono</p>
                                        <div className="btn-block">
                                            <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                                                <i className="far fa-play" />
                                                Play
                                            </a>
                                            <a href="anime-detail.html" className="cus-btn sec">
                                                <i className="fal fa-info-circle" />
                                                More info
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xxl-4">
                                <div className="row">
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card mb-30">
                                            <img src="assets/media/anime-card/img-1.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">My Hero Academia</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card">
                                            <img src="assets/media/anime-card/img-2.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">Hell’s Paradise</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Start */}
                <div className="page-content">
                    {/* Categories Area Start */}
                    <section className="categories p-40">
                        <div className="container-fluid">
                            <div className="heading mb-32">
                                <h2 className="h-40 bold">Anime Genrs</h2>
                                <a href="anime-listing.html" className="light-btn primary">View All <i className="far fa-chevron-right" /></a>
                            </div>
                            <div className="row">
                                {
                                    genresanime.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-xxl-3 col-sm-6 mb-30">
                                                    <a href={value.url} className="categorie-item">
                                                        <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                        <div className="content">
                                                            <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                            <span className="h-20 color-medium-gray">{value.count}+ Animes</span>
                                                        </div>
                                                    </a>
                                                </div>
                                            </>
                                        )
                                    })
                                }

                            </div>
                        </div>
                    </section>
                    {/* Categories Area End */}

                    {/* Categories Area Start */}
                    <section className="categories p-40">
                        <div className="container-fluid">
                            <div className="heading mb-32">
                                <h2 className="h-40 bold">Manga Genrs</h2>
                                <a href="anime-listing.html" className="light-btn primary">View All <i className="far fa-chevron-right" /></a>
                            </div>
                            <div className="row">
                                {
                                    genresmanga.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-xxl-3 col-sm-6 mb-30">
                                                    <a href="anime-listing.html" className="categorie-item">
                                                        <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                        <div className="content">
                                                            <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                            <span className="h-20 color-medium-gray">{value.count}+ Animes</span>
                                                        </div>
                                                    </a>
                                                </div>
                                            </>
                                        )
                                    })
                                }

                            </div>
                        </div>
                    </section>
                    {/* Categories Area End */}

                    {/* Recently Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Anime</h2>

                            <Slider {...settings}>
                                {topanime.map((item, index) => (
                                    <div key={index}>
                                        <div className="card st-2">
                                            <div className="img-block mb-20">
                                                <img src={item.images.webp.large_image_url} alt={item.title_english} />
                                                <a href="#" className="cus-btn light">
                                                    Stream Now <i className="far fa-play"></i>
                                                </a>
                                            </div>

                                            <div className="content">
                                                <h4 className="h-24 color-white bold">
                                                    {item.title_english}
                                                </h4>

                                                <ul className="tag unstyled">
                                                    <li>{item.genres[0]["name"]}</li>
                                                    <li>{item.year}</li>
                                                    <li>{item.episodes ? "EP-" + item.episodes : ""}</li>
                                                    <li className="icon">
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>{item.score}</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </section>
                    {/* Recently Area Start */}

                    {/* Recently Area Start */}
                    {/* <section className="trending p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Anime</h2>

                            <Slider {...settings}>
                                {topmanga.map((item, index) => (
                                    <div key={index}>
                                        <div className="card st-2">
                                            <div className="img-block mb-20">
                                                <img src={item.images.webp.large_image_url} alt={item.title_english} />
                                                <a href="#" className="cus-btn light">
                                                    Stream Now <i className="far fa-play"></i>
                                                </a>
                                            </div>

                                            <div className="content">
                                                <h4 className="h-24 color-white bold">
                                                    {item.title_english}
                                                </h4>

                                                <ul className="tag unstyled">
                                                    <li>{item.genres[0]["name"]}</li>
                                                    <li>{item.year}</li>
                                                    <li>{item.episodes ? "EP-" + item.episodes : ""}</li>
                                                    <li className="icon">
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>{item.score}</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </section> */}
                    {/* Recently Area Start */}
                </div>
                {/* Main Content End */}
                {/* Footer Area Start  */}
                <Footer />
                {/* modal-popup area end  */}
            </div>

        </div>
    )
}

export default Home
