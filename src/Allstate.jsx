import React, { useState } from "react";
import keralaImg from "../assets/kerala.jpg";
import coorgImg from "../assets/coorg.jpg";


const Allstates = () => {

  // 6 String States
  const [string_1, setString_1] = useState("Priya");
  const [string_2, setString_2] = useState("Darshini");
  const [string_3, setString_3] = useState("Keerthy");
  const [string_4, setString_4] = useState("Surya");
  const [string_5, setString_5] = useState("React");
  const [string_6, setString_6] = useState("Tailwind");

  //  4 Number States
  const [num_1, setNum_1] = useState(10);
  const [num_2, setNum_2] = useState(20);
  const [num_3, setNum_3] = useState(50);
  const [num_4, setNum_4] = useState(100);

  //  1 Null State
  const [value_null, setValue_null] = useState(null);

  //  1 Boolean State (true/false)
  const [isActive, setIsActive] = useState(false);

  //  5 Arrays
  const [arr_1, setArr_1] = useState([1, 2, 3]);
  const [arr_2, setArr_2] = useState(["apple", "banana"]);
  const [arr_3, setArr_3] = useState(["red", "green", "blue"]);
  const [arr_4, setArr_4] = useState([10, 20, 30, 40]);
  const [arr_5, setArr_5] = useState(["html", "css", "react"]);

  //  5 Objects (include image)
  const [obj_1, setObj_1] = useState({
    name: "Priya",
    age: 22,
    img: "/images/priya.jpg"
  });

  const [obj_2, setObj_2] = useState({
    name: "Surya",
    age: 25,
    img: "/images/surya.jpg"
  });

  const [obj_3, setObj_3] = useState({
    name: "Keerthy",
    age: 20,
    img: "/images/keerthy.jpg"
  });

  const [obj_4, setObj_4] = useState({
    title: "React Course",
    level: "Beginner",
    img: "/images/react.png"
  });

  const [obj_5, setObj_5] = useState({
    brand: "Nike",
    price: 1999,
    img: "/images/shoe.jpg"
  });

  //  5 Array of Objects (include images)
  const [arrayObj_1, setArrayObj_1] = useState([
    { id: 1, name: "Priya", img: "/images/p1.jpg" },
    { id: 2, name: "Dhanu", img: "/images/p2.jpg" }
  ]);

  const [arrayObj_2, setArrayObj_2] = useState([
    { id: 1, product: "Laptop", price: 50000, img: "/images/laptop.jpg" },
    { id: 2, product: "Mouse", price: 500, img: "/images/mouse.jpg" }
  ]);

  const [arrayObj_3, setArrayObj_3] = useState([
    { id: 1, course: "HTML", duration: "1 month", img: "/images/html.png" },
    { id: 2, course: "CSS", duration: "1 month", img: "/images/css.png" }
  ]);

  const [arrayObj_4, setArrayObj_4] = useState([
    { id: 1, movie: "Kantara", hero: "Rishab Shetty", img: "/images/kantara.jpg" },
    { id: 2, movie: "Leo", hero: "Vijay", img: "/images/leo.jpg" }
  ]);

  const [arrayObj_5, setArrayObj_5] = useState([
  { id: 1, place: "Kerala", rating: 5, img: keralaImg },
  { id: 2, place: "Coorg", rating: 4, img: coorgImg }
]);


  return (
    <>
      <h2>All States Created Successfully</h2>
    </>
  );
};

export default Allstates;
