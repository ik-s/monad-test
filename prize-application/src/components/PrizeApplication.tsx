import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import StatusBar from './StatusBar';
import HomeIndicator from './HomeIndicator';
import ProductImages from './ProductImages';
import InputFields from './InputFields';
import SubmitButton from './SubmitButton';

const Container = styled.div`
  width: 375px;
  height: 812px;
  background-color: #F7F8F9;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
`;

const ContentContainer = styled.div`
  width: 335px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
  margin-top: 158.5px;
`;

const HeaderSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 31px;
  width: 100%;
`;

const TextSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
  width: 263px;
`;

const EventTitle = styled.h1`
  font-family: Pretendard;
  font-weight: 500;
  font-size: 32px;
  line-height: 1.193;
  letter-spacing: -3%;
  text-align: center;
  color: #228CF6;
  margin: 0;
`;

const EventSubtitle = styled.h2`
  font-family: Pretendard;
  font-weight: 500;
  font-size: 22px;
  line-height: 1.193;
  letter-spacing: -3%;
  text-align: left;
  color: #131517;
  margin: 0;
`;

const BottomContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0);
  backdrop-filter: blur(64px);
`;

const PrizeApplication: React.FC = () => {
  const navigate = useNavigate();
  const [walletConnected, setWalletConnected] = useState(false);
  const [name, setName] = useState('');

  const handleWalletConnect = () => {
    setWalletConnected(true);
  };

  const handleNameChange = (value: string) => {
    setName(value);
  };

  const handleSubmit = () => {
    if (walletConnected && name.trim()) {
      navigate('/complete');
    } else {
      alert('지갑을 연결하고 이름을 입력해주세요.');
    }
  };

  return (
    <Container>
      <StatusBar />
      
      <ContentContainer>
        <HeaderSection>
          <TextSection>
            <EventTitle>이벤트 이름</EventTitle>
            <EventSubtitle>경품 당첨 기회에 도전하세요!</EventSubtitle>
          </TextSection>
          <ProductImages />
        </HeaderSection>
        
        <InputFields 
          walletConnected={walletConnected}
          name={name}
          onWalletConnect={handleWalletConnect}
          onNameChange={handleNameChange}
        />
        
        <SubmitButton 
          onClick={handleSubmit}
          disabled={!walletConnected || !name.trim()}
        />
      </ContentContainer>

      <BottomContainer>
        <HomeIndicator />
      </BottomContainer>
    </Container>
  );
};

export default PrizeApplication;
