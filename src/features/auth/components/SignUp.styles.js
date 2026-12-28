import styled, { keyframes } from "styled-components";

export const bounceX = keyframes`
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(3px); }
`;

export const PageWrapper = styled.div`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: linear-gradient(135deg, #f0fff4 0%, #dcfce7 100%);
`;

export const SignUpCard = styled.div`
    width: 100%;
    max-width: 28rem;
    background: white;
    border-radius: 1rem;
    box-shadow:
        0 4px 6px -1px rgba(0, 0, 0, 0.1),
        0 2px 4px -1px rgba(0, 0, 0, 0.06);
    padding: 2rem;
    transition: transform 0.3s ease;
`;

export const CardHeader = styled.div`
    text-align: center;
    margin-bottom: 1rem;
`;

export const Title = styled.h2`
    color: #166534;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
`;

export const AvatarWrapper = styled.div`
    width: 100px;
    height: 100px;
    margin: 0 auto 2rem;
    position: relative;
    cursor: pointer;
    border-radius: 50%;
    overflow: hidden;
`;

export const AvatarImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const AvatarPlaceholder = styled.div`
    width: 100%;
    height: 100%;
    background: #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const AvatarOverlay = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s ease;
    color: white;
    font-size: 0.875rem;

    ${AvatarWrapper}:hover & {
        opacity: 1;
    }
`;

export const HiddenInput = styled.input`
    display: none;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

export const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

export const InputWrapper = styled.div`
    position: relative;
    width: 100%;
`;

export const IconWrapper = styled.div`
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
`;

export const Input = styled.input`
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 3rem;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: all 0.2s ease;
    background: rgba(255, 255, 255, 0.9);
    padding-right: ${(props) => (props.type === "password" ? "3rem" : "1rem")};

    &:focus {
        outline: none;
        border-color: #22c55e;
        box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.2);
        background: white;
    }

    &:hover {
        background: white;
    }
`;

export const EyeButton = styled.button`
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s ease;

    &:hover {
        opacity: 0.7;
    }

    &:focus {
        outline: none;
    }
`;

export const SignUpButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.75rem 1rem;
    background: #22c55e;
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        background: #16a34a;
    }

    &:active {
        transform: scale(0.98);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

export const ArrowIconWrapper = styled.span`
    animation: ${bounceX} 1s infinite;
`;

export const Divider = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 0.25rem 0;
`;

export const DividerLine = styled.div`
    flex: 1;
    height: 1px;
    background: #e5e7eb;
`;

export const DividerText = styled.span`
    color: #666;
    font-size: 0.875rem;
`;

export const LoginLink = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.75rem 1rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    color: #16a34a;

    &:hover {
        background: #f9fafb;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }
`;
