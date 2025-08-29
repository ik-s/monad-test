import React from 'react';
import styled from 'styled-components';

const ProductImagesContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
`;

const ProductImage = styled.div<{ width: number; height: number }>`
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  background-image: url('/images/product1.png');
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  flex-shrink: 0;
`;

const ProductImages: React.FC = () => {
  return (
    <ProductImagesContainer>
      <ProductImage width={98} height={98} />
      <ProductImage width={97} height={97} />
      <ProductImage width={98} height={98} />
    </ProductImagesContainer>
  );
};

export default ProductImages;
