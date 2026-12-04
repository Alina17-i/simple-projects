class Products{
    constructor(){
        this.classNameActive = 'product-element__btn_active';
        this.ladelAdd = 'Добавить в корзину';
        this.ladelRemove = 'Удалить из корзины';
    }
    handleSetLocationStorage(element, id){
        const {pushProduct,products} = localStorageUtil.putProducts(id);

        if(pushProduct){
            element.classList.add(this.classNameActive);
            element.innerHTML = this.ladelRemove;
        }else{
            element.classList.remove(this.classNameActive);
            element.innerHTML = this.ladelAdd;
        }
        headerPage.render(products.length);
    }
    render(){
        const productsStore = localStorageUtil.getProducts();
        let htmlCatalog = '';
        CATALOG.forEach(({id, name, price, img}) => {
            let activeClass = '';
            let activeText = '';

            if(productsStore.indexOf(id) === -1){
                activeText = this.ladelAdd;
            }else{
                activeClass = ' ' + this.classNameActive;
                activeText = this.ladelRemove;
            }

            htmlCatalog += `
            <li class="product-element">
            <span class="product-element__name">${name}</span>
            <img class="product-element__img " src="${img}" />
            <span class="product-element__price">
            ⚡️ ${price.toLocaleString()} USD
            </span>
            <button class="product-element__btn${activeClass}" onclick="productsPage.handleSetLocationStorage(this, '${id}')">${activeText}</button>
            </li>
            `;
        });

        const html = `
        <ul class="product-container">
        ${htmlCatalog}
        </ul>
        `;

        ROOT_PRODUCTS.innerHTML = html;
    }
}

const productsPage = new Products();