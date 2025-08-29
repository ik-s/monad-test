import React from 'react';
import styled from 'styled-components';
import WalletIcon from './icons/WalletIcon';
import UserIcon from './icons/UserIcon';

interface InputFieldsProps {
  walletConnected: boolean;
  name: string;
  onWalletConnect: () => void;
  onNameChange: (value: string) => void;
}

const InputFieldsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

const InputField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background-color: #FDFEFE;
  border-radius: 10px;
  height: 47px;
  box-sizing: border-box;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const InputText = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: Pretendard;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.193;
  letter-spacing: -1.58%;
  color: ${props => props.value ? '#131517' : '#BDBDBD'};
  
  &::placeholder {
    color: #BDBDBD;
  }
  
  &:focus {
    color: #131517;
  }
`;

const WalletButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background-color: #FDFEFE;
  border: none;
  border-radius: 10px;
  height: 47px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #F5F5F5;
  }
`;

const WalletButtonText = styled.span<{ walletConnected: boolean }>`
  font-family: Pretendard;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.193;
  letter-spacing: -1.58%;
  color: ${({ walletConnected }) => walletConnected ? '#131517' : '#BDBDBD'};
`;

const InputFields: React.FC<InputFieldsProps> = ({
  walletConnected,
  name,
  onWalletConnect,
  onNameChange
}) => {
  return (
    <InputFieldsContainer>
      <WalletButton onClick={onWalletConnect}>
        <IconContainer>
          <WalletIcon />
        </IconContainer>
        <WalletButtonText walletConnected={walletConnected}>
          {walletConnected ? '지갑이 연결되었습니다' : '지갑을 연결해주세요...'}
        </WalletButtonText>
      </WalletButton>
      
      <InputField>
        <IconContainer>
          <UserIcon />
        </IconContainer>
        <InputText
          type="text"
          placeholder="이름을 입력해주세요..."
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
        />
      </InputField>
    </InputFieldsContainer>
  );
};

export default InputFields;
