const DesktopGallery = ({ images, onOpen }) => {
    const renderImage = (img, index, extraClasses = "") => (
        <div
            key={index}
            className={`relative group overflow-hidden cursor-pointer ${extraClasses}`}
            onClick={() => onOpen(index)}
        >
            <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg" />
        </div>
    );

    const getDesktopLayout = () => {
        switch (images.length) {
            case 0:
                return (
                    <div className="w-full aspect-video max-h-[550px] bg-gray-100 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">No images available</p>
                    </div>
                );

            case 1:
                return (
                    <div className="w-full aspect-video max-h-[550px] overflow-hidden">
                        {renderImage(images[0], 0, "w-full h-full")}
                    </div>
                );

            case 2:
                return (
                    <div className="w-full grid grid-cols-2 gap-4 aspect-video max-h-[550px]">
                        {images?.map((img, index) => renderImage(img, index))}
                    </div>
                );

            case 3:
                return (
                    <div className="w-full grid grid-cols-2 gap-4 aspect-video max-h-[550px]">
                        {renderImage(images[0], 0)}
                        <div className="grid grid-rows-2 gap-4">
                            {images
                                .slice(1)
                                ?.map((img, index) => renderImage(img, index + 1))}
                        </div>
                    </div>
                );

            case 4:
                return (
                    <div className="w-full grid grid-cols-3 gap-4 aspect-video max-h-[550px]">
                        {renderImage(images[0], 0, "col-span-2 h-full")}
                        <div className="grid grid-rows-3 gap-4">
                            {images
                                .slice(1)
                                ?.map((img, index) => renderImage(img, index + 1))}
                        </div>
                    </div>
                );

            default: // 5 or more images
                return (
                    <div className="w-full grid grid-cols-3 gap-4 aspect-video max-h-[550px]">
                        {renderImage(images[0], 0, "col-span-2 h-full")}
                        <div className="grid grid-rows-2 gap-4">
                            <div className="grid grid-cols-2 gap-4">
                                {images
                                    .slice(1, 3)
                                    ?.map((img, index) => renderImage(img, index + 1))}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {images
                                    .slice(3, 5)
                                    ?.map((img, index) => renderImage(img, index + 3))}
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="w-full animate-fadeIn">
            <div className="p-4 bg-white rounded-lg shadow-lg">
                {getDesktopLayout()}
            </div>
        </div>
    );
};

export default DesktopGallery;
