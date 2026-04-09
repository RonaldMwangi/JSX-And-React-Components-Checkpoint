import product from "../product";

const Image = () => {
    return (
        <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover rounded-xl"
        />
    );
};

export default Image;