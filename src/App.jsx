import './App.css'
import Menu from "./com/Menu";
import products from "./data";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import React, { useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './styles.css';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
console.log(products)

function App() {

    const [list, setList] = useState("전체");
    const [search, setSearch] = useState("");

    let items = []
    if (list == "전체") {
        items = products

    } else {
        items = products.filter((product) => {

            return product.category == list
        })
        console.log(items)
    }
    const result = items.filter((item) => {
        return item.name.includes(search);
    });

    return (
        <>
            <div>
                <h2>MENU</h2>
                <input value={search} placeholder='메뉴입력' onChange={(e) => {
                    return setSearch(e.target.value);
                }}></input>
                <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
                <button className={list === "전체" ? "active" : ""}
                    onClick={() => { setList("전체") }}>전체</button>
                <button className={list === "커피" ? "active" : ""} onClick={() => { setList("커피") }} >커피</button>
                <button className={list === "디저트" ? "active" : ""} onClick={() => { setList("디저트") }} >디저트</button>


                {(search ? result : items).map((item) => {
                    return <Menu item={item} key={item.id} />;
                })}
            </div >


            <div className="slide-wrap">
                <h2 className="Sig">Signature</h2>
                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide>    <div
                        className="slide-img"
                        style={{ backgroundImage: "url('/img/image6.jpg')" }}
                    ></div>
                        <span>딥 카페라떼</span></SwiperSlide>
                    <SwiperSlide>    <div
                        className="slide-img"
                        style={{ backgroundImage: "url('/img/image7.jpg')" }}
                    ></div>
                        <span>레몬 아메리카노</span></SwiperSlide>




                </Swiper></div>
        </>
    )
}
export default App
