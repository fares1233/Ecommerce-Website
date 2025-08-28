const swiper_items_sale = document.getElementById("swiper_items_sale");
const swiper_electronic = document.getElementById("swiper_electronic");
const swiper_appliances = document.getElementById("swiper_appliances");
const swiper_mobile = document.getElementById("swiper_mobile");

fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);

        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        
        data.forEach((product) => {
            if (product.old_price) {
                const isExist = cart.some(el => el.id === product.id)
                let descound = Math.floor(
                    ((product.old_price - product.price) / product.old_price) *
                        100
                );

                swiper_items_sale.innerHTML += `
                <div class="swiper-slide product">

                        <span class="sale_present" > %${descound}</span>

                        <div class="img_product">
                        <a href="#"><img src=${product.img} alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        
                        <p class="name_product"><a href="#">${product.name}?</a></p>
                        
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">$${product.old_price}</p>
                        </div>
                        
                        <div class="icons">
                            <span class="btn_add_cart ${isExist ? 'active' : ''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isExist ? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                            
                        </div>

                    </div>
                `;
            }

            if (product.catetory === "electronics") {
                const isExist = cart.some(el => el.id === product.id)

                let descound;
                if (product.old_price) {
                    descound = Math.floor(
                        ((product.old_price - product.price) /
                            product.old_price) *
                            100
                    );
                }

                swiper_electronic.innerHTML += `
                <div class="swiper-slide product">

                        ${
                            descound
                                ? `<span class="sale_present" >  %${descound}</span>`
                                : ""
                        }



                        <div class="img_product">
                        <a href="#"><img src=${product.img} alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        
                        <p class="name_product"><a href="#">${
                            product.name
                        }?</a></p>
                        
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">${
                                product.old_price ? product.old_price : ""
                            }</p>
                        </div>
                        
                        <div class="icons">
                            <span class="btn_add_cart ${isExist ? 'active' : ''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isExist ? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                            
                        </div>

                    </div>
                `;
            }

            if (product.catetory === "appliances") {
                let descound;
                const isExist = cart.some(el => el.id === product.id)

                if (product.old_price) {
                    descound = Math.floor(
                        ((product.old_price - product.price) /
                            product.old_price) *
                            100
                    );
                }

                swiper_appliances.innerHTML += `
                <div class="swiper-slide product">

                        ${
                            descound
                                ? `<span class="sale_present" >  %${descound}</span>`
                                : ""
                        }



                        <div class="img_product">
                        <a href="#"><img src=${product.img} alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        
                        <p class="name_product"><a href="#">${
                            product.name
                        }?</a></p>
                        
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">${
                                product.old_price ? product.old_price : ""
                            }</p>
                        </div>
                        
                        <div class="icons">
                            <span class="btn_add_cart ${isExist ? 'active' : ''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isExist ? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                            
                        </div>

                    </div>
                `;
            }

            if (product.catetory === "mobiles") {
                let descound;
                const isExist = cart.some(el => el.id === product.id)

                if (product.old_price) {
                    descound = Math.floor(
                        ((product.old_price - product.price) /
                            product.old_price) *
                            100
                    );
                }

                swiper_mobile.innerHTML += `
                <div class="swiper-slide product">

                        ${
                            descound
                                ? `<span class="sale_present" >  %${descound}</span>`
                                : ""
                        }



                        <div class="img_product">
                        <a href="#"><img src=${product.img} alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        
                        <p class="name_product"><a href="#">${
                            product.name
                        }?</a></p>
                        
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">${
                                product.old_price ? product.old_price : ""
                            }</p>
                        </div>
                        
                        <div class="icons">
                            <span class="btn_add_cart ${isExist ? 'active' : ''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isExist ? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                            
                        </div>

                    </div>
                `;
            }


        });
    });
