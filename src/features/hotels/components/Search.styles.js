import styled from "styled-components";

export const Wrapper = styled.div`
    background-color: #f0f5ff;
    color: #2d3436;
    min-height: 100vh;
    padding: 20px;
    position: relative;
    overflow: hidden;
    font-family: "Josefin Sans", sans-serif;
    font-optical-sizing: auto;
    font-weight: 400;
    font-style: normal;
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    max-width: 1440px;
    margin: 0 auto;
    @media (min-width: 768px) {
        flex-direction: row;
    }
`;

export const SearchResults = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    flex: 7;
`;

export const SearchBar = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    background: white;
    padding: 16px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

    input {
        padding: 12px 16px;
        border: 2px solid #eee;
        border-radius: 8px;
        flex: 1;
        background-color: #fff;
        color: #2d3436;
        font-size: 1rem;
        transition: all 0.3s ease;

        &:focus {
            border-color: #059669;
            box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
        }
    }

    .search {
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        background-color: #4caf50;
        color: #fff;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
            background-color: #047857;
            transform: translateY(-1px);
        }
    }
`;

export const FilterButton = styled.button`
    padding: 12px 24px;
    background: linear-gradient(135deg, #8b4513, #cd853f) !important;
    border: none;
    border-radius: 8px;
    color: #fff;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;

    &:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(205, 133, 63, 0.2);
    }
`;

export const ResultsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;

    @media (max-width: 1200px) {
        grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 900px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

export const ResultCard = styled.div`
    background-color: #fff;
    border-radius: 16px;
    padding: 0;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    text-align: center;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;

    &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
    }

    .result-card-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
        transition: transform 0.3s ease;
    }

    &:hover .result-card-image {
        transform: scale(1.05);
    }

    .result-card-content {
        padding: 20px;
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        h3 {
            margin: 8px 0 12px;
            color: #059669;
            font-size: 1.25rem;
            font-weight: 600;
        }

        p {
            margin: 8px 0;
            color: #2d3436;
            font-size: 1.1rem;
            font-weight: 500;
        }
    }

    .result-card-button {
        padding: 10px 20px;
        background: #f3e5d0;
        color: #6e260e;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        margin: 16px;
        font-weight: 500;

        &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(5, 150, 105, 0.2);
        }
    }
`;

export const FilterBox = styled.div`
    position: absolute;
    z-index: 10;
    top: ${(props) => (window.innerWidth <= 768 ? (window.innerWidth <= 500 ? "420px" : "320px") : "530px")};
    right: 0;
    transform: ${(props) =>
        window.innerWidth <= 768 ? "translateY(-50%)" : "translate(-5%, -65%)"};
    background-color: #fff;
    padding: ${(props) => (window.innerWidth <= 768 ? "24px 16px" : "32px")};
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    width: ${(props) => (window.innerWidth <= 768 ? "90%" : "350px")};
    margin: ${(props) => (window.innerWidth <= 768 ? "0 auto" : "0")};
    border: 1px solid rgba(5, 150, 105, 0.1);
    overflow-y: auto;

    @media (max-width: 480px) {
        width: 95%;
        padding: 20px 12px;
    }
`;

export const CloseButton = styled.button`
    position: absolute;
    top: ${(props) => (window.innerWidth <= 768 ? "12px" : "16px")};
    right: ${(props) => (window.innerWidth <= 768 ? "12px" : "16px")};
    background: none;
    border: none;
    font-size: ${(props) => (window.innerWidth <= 768 ? "20px" : "24px")};
    color: #059669;
    cursor: pointer;
    transition: transform 0.3s ease;
    z-index: 1;

    &:hover {
        transform: rotate(90deg);
    }
`;

export const FilterSection = styled.div`
    margin-bottom: ${(props) => (window.innerWidth <= 768 ? "20px" : "24px")};
    display: flex;
    flex-direction: column;
    gap: ${(props) => (window.innerWidth <= 768 ? "8px" : "12px")};
`;

export const CheckboxContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: ${(props) => (window.innerWidth <= 768 ? "8px" : "12px")};
    justify-content: center;

    @media (max-width: 480px) {
        gap: 6px;
    }
`;

export const CheckboxLabel = styled.label`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: ${(props) => (window.innerWidth <= 768 ? "6px" : "8px")};
    border: 2px solid ${({ checked }) => (checked ? "#059669" : "#eee")};
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    width: ${(props) => (window.innerWidth <= 768 ? "80px" : "90px")};
    text-align: center;
    background-color: ${({ checked }) => (checked ? "#ECFDF5" : "#fff")};
    box-shadow: ${({ checked }) =>
        checked
            ? "0 4px 12px rgba(5, 150, 105, 0.15)"
            : "0 2px 8px rgba(0, 0, 0, 0.05)"};

    &:hover {
        border-color: #10b981;
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(5, 150, 105, 0.1);
    }

    @media (max-width: 480px) {
        width: 70px;
        font-size: 0.9rem;
        padding: 4px;
    }
`;

export const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
    display: none;
`;

export const PriceRange = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: ${(props) => (window.innerWidth <= 768 ? "6px" : "8px")};

    span {
        font-size: ${(props) => (window.innerWidth <= 768 ? "0.9rem" : "0.95rem")};
        color: #2d3436;
        font-weight: 500;
    }

    @media (max-width: 480px) {
        span {
            font-size: 0.85rem;
        }
    }
`;

export const PaginationContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 40px 0;
    gap: 20px;
`;

export const PaginationNumbers = styled.div`
    display: flex;
    gap: 10px;
`;

export const PageButton = styled.button`
    width: 40px;
    height: 40px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background-color: white;
    transition: all 0.3s ease;

    &:hover:not(:disabled) {
        background-color: #1c8e20;
        color: white;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    ${(props) =>
        props.active &&
        `
        background-color: #4caf50;
        color: white;
        border-color: #4caf50;
    `}
`;

export const NavigationButton = styled(PageButton)`
    &:hover:not(:disabled) {
        background-color: #1c8e20;
    }
`;
