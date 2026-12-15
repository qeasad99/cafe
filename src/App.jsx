
import './App.css'
import Menu from "./com/Menu";
import { useState } from "react";
import products from "./data";
console.log(products)

function App() {


    const [list, setList] = useState("");

    let items = []
    if (list == "전체") {
        items = products

    } else {
        items = products.filter((product) => {

            return product.category == list
        })
        console.log(items)
    }
    const result = products.filter((item) =>
        item.name.includes(list))

    return (
        <>
            <div>
                <h2>MENU</h2>
                <input value={list} placeholder='메뉴입력' onChange={(e) => {
                    return setList(e.target.value);
                }}></input>
                <button className={list === "전체" ? "active" : ""}
                    onClick={() => { setList("전체") }}>전체</button>
                <button className={list === "커피" ? "active" : ""} onClick={() => { setList("커피") }} >커피</button>
                <button className={list === "디저트" ? "active" : ""} onClick={() => { setList("디저트") }} >디저트</button>


                {items.map((item) => {
                    return <Menu item={item} key={item.id} />;
                })}

                {result.map((item) => {


                    return <Menu item={item} key={item.id} />
                })}
            </div >


        </>
    )
}

export default App
