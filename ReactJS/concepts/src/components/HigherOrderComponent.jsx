function ProductTitle({ name }) {
    return <h2 className="text-xl font-bold">{name}</h2>;
}


const withLoading = (WrappedComponent) => {
    return function LoadingWrapper({ isLoading, ...props }) {
        if (isLoading) {
            return <p className="text-gray-500">Loading...</p>;
        }

        return <WrappedComponent {...props} />;
    };
}

const ProductTitleWithLoading = withLoading(ProductTitle)

export default () => {
    return (
        <>
            <ProductTitleWithLoading isLoading={true} name="Mechanical Keyboard" />
            <ProductTitleWithLoading isLoading={false} name="Mechanical Keyboard" />
        </>
    )
}