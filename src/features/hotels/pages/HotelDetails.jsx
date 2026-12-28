import useHotelDetails from "@/features/hotels/hooks/useHotelDetails";
import "./HotelDetails.css";
import PriceCard from "@/features/bookings/components/PriceCard";
import {
    Details,
    Right,
    Wrapper,
} from "@/features/hotels/components/HotelDetails.styles";
import HotelInfo from "@/features/hotels/components/HotelInfo";
import HotelTitle from "@/features/hotels/components/HotelTitle";
import ImageGallery from "@/features/hotels/components/ImageGallery";
import ReviewCard from "@/features/hotels/components/ReviewCard";
import ReviewForm from "@/features/hotels/components/ReviewForm";
import Preloader from "@/shared/components/Preloader";

const HotelDetails = () => {
    const {
        isLoading,
        hotel,
        hotelRating,
        reviews,
        openMap,
        showPopup,
        guestNames,
        checkInDate,
        checkOutDate,
        rooms,
        amount,
        changeComment,
        comment,
        commentHandler,
        user,
        handleShare,
        handleBookClick,
        handlePopupClose,
        handleGuestNameChange,
        handleRemoveGuest,
        handleAddGuest,
        setCheckInDate,
        setCheckOutDate,
        handlePay,
        handleDeleteReview,
    } = useHotelDetails();

    if (isLoading) return <Preloader />;

    return (
        <div className="hotelPage" id="hotelPage">
            <Wrapper>
                <div>
                    <HotelTitle hotel={hotel} handleShare={handleShare} />
                    <ImageGallery images={hotel.images} />
                    <Details>
                        <HotelInfo
                            hotelRating={hotelRating}
                            reviews={reviews}
                            hotel={hotel}
                            openMap={openMap}
                        />
                        <Right>
                            <PriceCard
                                hotel={hotel}
                                showPopup={showPopup}
                                guestNames={guestNames}
                                checkInDate={checkInDate}
                                checkOutDate={checkOutDate}
                                rooms={rooms}
                                amount={amount}
                                handleBookClick={handleBookClick}
                                handlePopupClose={handlePopupClose}
                                handleGuestNameChange={handleGuestNameChange}
                                handleRemoveGuest={handleRemoveGuest}
                                handleAddGuest={handleAddGuest}
                                setCheckInDate={setCheckInDate}
                                setCheckOutDate={setCheckOutDate}
                                handlePay={handlePay}
                            />
                        </Right>
                    </Details>
                    <div
                        className="max-w-full mx-auto p-6 md:p-10 bg-slate-50 rounded-2xl shadow-md max-md:mt-6"
                        id="comment-section"
                    >
                        {/* Comment Input Area */}
                        <ReviewForm
                            showPopup={showPopup}
                            changeComment={changeComment}
                            comment={comment}
                            commentHandler={commentHandler}
                        />

                        {/* Reviews List */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-slate-800">
                                    Customer Reviews
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {reviews?.map((review, index) => (
                                    <ReviewCard
                                        key={index}
                                        review={review}
                                        user={user}
                                        showPopup={showPopup}
                                        handleDeleteReview={handleDeleteReview}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Wrapper>
        </div>
    );
};

export default HotelDetails;
