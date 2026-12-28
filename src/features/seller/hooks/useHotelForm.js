import { useRef, useState } from "react";
import toast from "react-hot-toast";
import checkPdf from "@/shared/lib/checkPdf";
import uploadFile from "@/shared/services/uploadFile";
import useAction from "@/shared/hooks/useAction";

const MAX_IMAGES = 5;

const NEW_HOTEL = {
    images: [],
    title: "",
    description: "",
    maxGuests: 1,
    facilities: [],
    address: "",
    city: "",
    state: "",
    pinCode: "",
    price: 0,
    pdf: "",
};

/**
 * The form for creating or editing a hotel. onSave receives the hotel with its
 * uploaded files, and onSaved runs only when saving succeeded.
 */
export default function useHotelForm({
    hotel = NEW_HOTEL,
    onSave,
    onSaved,
    successMessage,
}) {
    const [details, setDetails] = useState(hotel);
    // New images also have a file, which is uploaded on submit.
    const [images, setImages] = useState(hotel.images.map((url) => ({ url })));
    const [pdfFile, setPdfFile] = useState(null);
    const [pdfError, setPdfError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const imageInputRef = useRef(null);
    const pdfInputRef = useRef(null);
    const run = useAction();

    const toggleFacility = (name) =>
        setDetails((prev) => ({
            ...prev,
            facilities: prev.facilities.includes(name)
                ? prev.facilities.filter((facility) => facility !== name)
                : [...prev.facilities, name],
        }));

    const addImages = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + images.length > MAX_IMAGES) {
            toast.error(`You can only upload a maximum of ${MAX_IMAGES} images.`);
            return;
        }
        const added = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
        setImages((prev) => [...prev, ...added]);
    };

    const attachPdf = (e) => {
        const file = e.target.files[0];
        const problem = checkPdf(file);
        setPdfError(problem);
        setPdfFile(problem ? null : file);
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const saved = await run(async () => {
            const urls = [];
            for (const { file, url } of images) {
                urls.push(file ? await uploadFile(file) : url);
            }
            const pdf = pdfFile ? await uploadFile(pdfFile) : details.pdf;
            await onSave({ ...details, images: urls, pdf });
        }, successMessage);
        setIsSubmitting(false);
        if (saved) onSaved();
    };

    return {
        details,
        handleDetailChange: ({ target: { name, value } }) =>
            setDetails((prev) => ({ ...prev, [name]: value })),
        toggleFacility,
        images,
        imageInputRef,
        canAddImages: images.length < MAX_IMAGES,
        chooseImages: () => {
            if (images.length < MAX_IMAGES) imageInputRef.current.click();
        },
        addImages,
        removeImage: (index) => setImages((prev) => prev.filter((_, i) => i !== index)),
        pdfInputRef,
        choosePdf: () => pdfInputRef.current.click(),
        attachPdf,
        pdfFile,
        pdfError,
        isSubmitting,
        handleSubmit,
    };
}
