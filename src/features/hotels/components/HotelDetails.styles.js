import styled, { keyframes } from "styled-components";
import Rating from "@mui/material/Rating";

export const fadeIn = keyframes`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
`;

export const Wrapper = styled.div`
    color: #333;
    min-height: 100vh;
    padding: 20px;
`;

export const TitleSection = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    margin-top: 60px;
`;

export const PropertyName = styled.h1`
    font-size: 28px;
    font-family: "Helvetica Neue", sans-serif;
    color: #333;
`;

export const ActionButtons = styled.div`
    display: flex;
    gap: 10px;
`;

export const ShareButton = styled.button`
    background: none;
    border: none;
    color: #333;
    font-size: 24px;
    cursor: pointer;

    &:hover {
        color: #666;
    }
`;

export const Details = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 20px;

    @media (min-width: 768px) {
        flex-direction: row;
    }
`;

export const Left = styled.div`
    animation: ${fadeIn} 0.5s ease forwards;
    flex: 2;
    margin-right: 20px;

    & > * {
        margin-bottom: 20px;
    }
`;

export const GuestReviews = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
    }
`;

export const GuestFavourite = styled.div`
    font-size: 16px;
    font-weight: bold;
    color: #cd7f32;

    @media (max-width: 768px) {
        font-size: 14px;
    }
`;

export const RatingWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;

    @media (max-width: 768px) {
        gap: 5px;
    }
`;

export const RatingValue = styled.div`
    margin-top: 4px;
    font-size: 18px;
    color: #333;

    @media (max-width: 768px) {
        font-size: 16px;
    }
`;

export const ReviewCount = styled.div`
    font-size: 14px;
    color: #666;

    @media (max-width: 768px) {
        font-size: 12px;
    }
`;

export const StyledRating = styled(Rating)`
    .MuiRating-icon {
        font-size: 1.2rem;
    }

    @media (max-width: 768px) {
        .MuiRating-icon {
            font-size: 1rem;
        }
    }
`;

export const Features = styled.div`
    display: flex;
    justify-content: space-between;

    label {
        font-size: 18px;
        color: #333;

        input {
            margin-right: 5px;
        }
    }

    @media (max-width: 768px) {
        label {
            font-size: 10px;
        }
    }
`;

export const CheckboxContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;

    @media (max-width: 768px) {
        gap: 5px;
    }
`;

export const CheckboxLabel = styled.label`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100px;
    height: 100px;
    text-align: center;
    background-color: ${({ checked }) => (checked ? "#CAFFCB" : "#fff")};
    border-color: ${({ checked }) => (checked ? "#04AF70" : "#ddd")};
    box-shadow: ${({ checked }) =>
        checked ? "0 4px 8px rgba(0, 0, 0, 0.2)" : "0 2px 4px rgba(0, 0, 0, 0.1)"};

    &:hover {
        border-color: #04af70;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    @media (max-width: 768px) {
        width: 80px;
        height: 80px;
        padding: 5px;
        font-size: 0.1rem;
    }

    @media (max-width: 480px) {
        width: 60px;
        height: 60px;
        padding: 3px;
        font-size: 0.1rem;
    }
`;

export const IconWrapper = styled.div`
    margin: 5px;

    @media (max-width: 768px) {
        margin: 3px 0;
    }

    @media (max-width: 480px) {
        margin-bottom: 2px;
    }
`;

export const Description = styled.div`
    font-size: 18px;
    color: #333;
`;

export const City = styled.div`
    font-size: 18px;
    color: #333;
`;

export const State = styled.div`
    font-size: 18px;
    color: #333;
`;

export const PinCode = styled.div`
    font-size: 18px;
    color: #333;
`;

export const Right = styled.div`
    animation: ${fadeIn} 0.5s ease forwards;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
`;

export const PriceSection = styled.div`
    background-color: #f9f9f9;
    padding: 30px;
    border-radius: 10px;
    text-align: center;
    border: 1px solid #ddd;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;

    p {
        margin-bottom: 20px;
        font-size: 22px;
        font-weight: bold;
        color: #333;
    }

    button {
        padding: 5px 10px;
        background-color: #4caf50;
        border: 1px solid #4caf50;
        border-radius: 5px;
        color: #fff;
        font-size: 16px;
        cursor: pointer;
        transition: background-color 0.3s;
        font-size: 18px;

        &:hover {
            background-color: #04af70;
            border: 1px solid #04af70;
        }
    }

    @media (max-width: 768px) {
        width: 100%;
        padding: 20px;
    }
`;

export const DiscountedPrice = styled.span`
    color: #e57373;
`;

export const Avatar = styled.img`
    border-radius: 50%;
    height: 80px;
    margin-right: 10px;
`;

export const slideIn = keyframes`
  from { 
    opacity: 0;
    transform: translateY(-20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
`;

export const PopupOverlay = styled.div`
    position: fixed;
    width: 100vw !important;
    height: 100vh !important;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(5px);
    display: flex;
    justify-content: center;
    align-items: center;
    animation: ${fadeIn} 0.3s ease-out;
`;

export const PopupContent = styled.div`
    position: relative;
    z-index: 1000;
    margin-top: 5rem;
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    max-width: 800px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
    animation: ${slideIn} 0.4s ease-out;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
        width: 0px;
        background: transparent;
    }
`;

export const PopupHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    border-bottom: 2px solid #f0f0f0;
    padding-bottom: 1rem;

    h2 {
        font-size: 1.75rem;
        color: #2d3748;
        margin: 0;
        font-weight: 600;
    }
`;

export const CloseButton = styled.button`
    background-color: transparent;
    border: none;
    color: #718096;
    font-size: 1.75rem;
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 0.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;

    &:hover {
        background-color: #f7fafc;
        color: #2d3748;
        transform: rotate(90deg);
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.5);
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

export const GuestDetails = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.25rem;
    background: #f8fafc;
    padding: 1.5rem;
    border-radius: 0.75rem;
    margin-bottom: 0.75rem;
    border: 1px solid #e2e8f0;
    transition: all 0.3s ease;

    &:hover {
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        transform: translateY(-2px);
    }
`;

export const FormItem = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    label {
        font-weight: 600;
        color: #4a5568;
        font-size: 0.875rem;
        letter-spacing: 0.025em;
    }

    input,
    .react-datepicker-wrapper {
        width: 100%;
        padding: 0.75rem;
        border: 2px solid #e2e8f0;
        border-radius: 0.5rem;
        font-size: 1rem;
        transition: all 0.2s ease;

        &:focus {
            outline: none;
            border-color: #4299e1;
            box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.25);
        }

        &:hover {
            border-color: #cbd5e0;
        }
    }
`;

export const buttonBase = styled.button`
    padding: 0.75rem 1.25rem;
    font-size: 1rem;
    font-weight: 600;
    color: white;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.2s ease;
    letter-spacing: 0.025em;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.5);
    }
`;

export const AddGuestButton = styled(buttonBase)`
    background-color: #48bb78;
    align-self: flex-start;

    &:hover {
        background-color: #38a169;
    }
`;

export const PayButton = styled(buttonBase)`
    background-color: #4299e1;
    align-self: center;
    width: 200px;

    &:hover {
        background-color: #3182ce;
    }
`;

export const RemoveGuestButton = styled(buttonBase)`
    background-color: #f56565;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;

    &:hover {
        background-color: #e53e3e;
    }
`;

export const DatePickerWrapper = styled.div`
    display: flex;
    gap: 1.25rem;
    margin-bottom: 1.25rem;

    @media (max-width: 640px) {
        flex-direction: column;
    }
`;

export const SummarySection = styled.div`
    background: linear-gradient(135deg, #cd7f32, #daa520);
    padding: 1.5rem;
    border-radius: 0.75rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

export const SummaryItem = styled.div`
    text-align: center;
    padding: 0.5rem 1rem;

    label {
        font-weight: 600;
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.875rem;
        display: block;
        margin-bottom: 0.375rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }

    p {
        font-size: 1.25rem;
        font-weight: 700;
        color: white;
        margin: 0;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
`;
