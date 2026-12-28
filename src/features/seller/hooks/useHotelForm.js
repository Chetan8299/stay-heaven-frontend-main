import { useState } from "react";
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
    price: "",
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
        e.target.value = ""; // so a removed photo can be picked again
        if (files.length + images.length > MAX_IMAGES) {
            toast.error(`A hotel can have up to ${MAX_IMAGES} photos`);
            return;
        }
        const added = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
        setImages((prev) => [...prev, ...added]);
    };

    const attachPdf = (e) => {
        const file = e.target.files[0];
        if (!file) return; // closed the file window without choosing
        const problem = checkPdf(file);
        setPdfError(problem);
        setPdfFile(problem ? null : file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!pdfFile && !details.pdf) {
            setPdfError("Please attach the hotel's documents.");
            return;
        }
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
        canAddImages: images.length < MAX_IMAGES,
        addImages,
        removeImage: (index) => setImages((prev) => prev.filter((_, i) => i !== index)),
        attachPdf,
        pdfFile,
        pdfError,
        isSubmitting,
        handleSubmit,
    };
}
