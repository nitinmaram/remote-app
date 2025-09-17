import styled from "styled-components";

const StyledButton = styled.button`
  background: #0070f3;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`;

export default function Button() {
  return <StyledButton>🚀 Remote Button</StyledButton>;
}
