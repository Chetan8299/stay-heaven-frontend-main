import styled from "styled-components";

export const Wrapper = styled.div`
    background-color: #f0f0f0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 92vh;
`;

export const Card = styled.div`
    background-color: #d4f3c2;
    padding: 40px;
    border-radius: 10px;
    box-shadow:
        rgba(0, 0, 0, 0.25) 0px 54px 55px,
        rgba(0, 0, 0, 0.12) 0px -12px 30px,
        rgba(0, 0, 0, 0.12) 0px 4px 6px,
        rgba(0, 0, 0, 0.17) 0px 12px 13px,
        rgba(0, 0, 0, 0.09) 0px -3px 5px;
    text-align: center;
    max-width: 400px;
    width: 90%;
    margin: 20px;

    @media (max-width: 768px) {
        padding: 20px;
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
`;

export const Input = styled.input`
    padding: 10px;
    margin-bottom: 20px;
    border: 1px solid #cecece;
    border-radius: 5px;
    background-color: #fff;
    color: #333;
    font-size: 16px;

    &::placeholder {
        color: #999;
    }

    @media (max-width: 768px) {
        padding: 8px;
        font-size: 14px;
    }
`;

export const SubmitButton = styled.button`
    padding: 10px;
    background-color: #90ee90;
    border: solid 0.5px green;
    margin-top: 10px;
    border-radius: 5px;
    color: #333;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
        background-color: #057807;
        color: #fff;
    }

    @media (max-width: 768px) {
        padding: 8px;
        font-size: 14px;
    }
`;
