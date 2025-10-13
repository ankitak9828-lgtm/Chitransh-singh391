import kids_wear_sample1 from './kids_wear_sample1.png';
import kids_wear_sample2 from './kids_wear_sample2.png';
import man_jeans_sample1 from './man_jeans_sample1.png';
import man_tshirt_sample1 from './man_tshirt_sample1.png';
import man_tshirt_sample2 from './man_tshirt_sample2.png';
import man_tshirt_sample3 from './man_tshirt_sample3.png';
import man_tshirt_sample4 from './man_tshirt_sample4.png';
import man_tshirt_sample5 from './man_tshirt_sample5.png';
import woman_lower_sample1 from './woman_lower_sample1.png';
import woman_tshirt_sample1 from './woman_tshirt_sample1.png';
import woman_tshirt_sample2 from './woman_tshirt_sample2.png';
import woman_tshirt_sample3 from './woman_tshirt_sample3.png';
import logo from './logo.png';
import search from './Search.png';
import profile from './profile.png';
import cart from './cart.png';
import menu from './Menu.png';
import left_side_arrow from './left_side_arrow.png';
import Hero from './Hero.png';
import Child_girl from './Child_girl.png';
import exchange_icon from './exchange_icon.png';
import quality from './Quality.png';
import handshake from './handshake_icon.png';
import dropdown from './dropdown.png';
import cross_icon from './cross_icon.png';
import star_icon from './star_icon.png';
import dull_star from './dull_star.png';
import bin_icon from './bin_icon.png';
import Stripe_icon from './Stripe_icon.png';
import razorpay_icon from './razorpay_icon.png';
import about_img from './about_img.png';
import Contact_us from './Contact_us.png';

export const assets = {
    logo,
    search,
    profile,
    cart,
    menu,
    Hero,
    Child_girl,
    exchange_icon,
    quality,
    handshake,
    dropdown,
    cross_icon,
    star_icon,
    dull_star,
    bin_icon,
    Stripe_icon,
    about_img,
    Contect_us,
    Razorpay_icon,
    left_side_arrow,
    kids_wear_sample1,
    kids_wear_sample2,
    man_jeans_sample1,
    man_tshirt_sample1,
    man_tshirt_sample2,
    man_tshirt_sample3,
    man_tshirt_sample4,
    man_tshirt_sample5,
    woman_lower_sample1,
    woman_tshirt_sample1,
    woman_tshirt_sample2,
    woman_tshirt_sample3
}

export const products = [
    {
        _id:"aaaaa",
        name: "Women Round Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for women.",
        price: 100,
        image:[woman_tshirt_sample2,woman_tshirt_sample3,woman_tshirt_sample1],
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: false,
        category:"Women",
       
    },
    {
        _id:"aaaab",
        name: "Men Round Nack Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for Men.",
        price: 200,
        image:[man_tshirt_sample1,man_tshirt_sample2,man_tshirt_sample4,man_tshirt_sample5],
        subCategory: "Topwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: true,
        category:"Men"
    },

    {
        _id:"aaaac",
        name: "kids stylish topwears",
        description: "A stylish and comfortable wears for kids.",
        price: 150,
        image:[kids_wear_sample1,kids_wear_sample2],
        subCategory: "Topwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: true,
        category:"Kids"
    },
    {
        _id:"aaaad",
        name: "Women stylish lowers",
        description: "A stylish and comfortable wears for womans.",
        price: 120,
        image:[woman_lower_sample1],
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: false,
        category:"Women"
    },
    {
        _id:"aaaae",
        name: "man stylish lowers",
        description: "A stylish and comfortable wears for mans.",
        price: 180,
        image:[man_jeans_sample1],
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: false,
        category:"Men"
    },
    {
        _id:"aaaaf",
        name: "child girl stylish dress",
        description: "A stylish and comfortable wears for child girls.",
        price: 150,
        image:[Child_girl],
        subCategory: "Topwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: true,
        category: "Kids"
    },
    {
        _id:"aaaag",
        name: "Men Round Nack Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for Men.",
        price: 200,
        image:[man_tshirt_sample5],
        subCategory: "Topwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: false,
        category:"Men"
    },
    {
        _id:"aaaah",
        name: "Women Round Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for women.",
        price: 100,
        image:[woman_tshirt_sample3],
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: false,
        category:"Women"
    },
    {
        _id:"aaaai",
        name: "Men Round Nack Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for Men.",
        price: 200,
        image:[man_tshirt_sample4],
        subCategory: "Topwear",
        sizes: ["S", "M", "L","XL"],
        date: 1716621345448,
        bestseller: false,
        category:"Men"
    },
    {
        _id:"aaaaj",
        name: "Women Round Cotton T-shirts",
        description: "A stylish and comfortable round neck cotton t-shirt for women.",
        price: 100,
        image:[woman_tshirt_sample1],
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: true,
        category:"Women"
    }

]
