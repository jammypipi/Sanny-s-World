import React, { useEffect, useState } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { FaFacebook, FaTiktok, FaYoutube } from 'react-icons/fa';

// --- GLOBAL STYLES ---
// It's good practice to define this once, either here or in your App.js
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&display=swap');

  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
`;

// --- ASSETS ---
const logoUrl = process.env.PUBLIC_URL + '/assets/hello01.png';
const bannerUrl = process.env.PUBLIC_URL + '/assets/b02.png'; // Corrected extension
const watermarkUrl = process.env.PUBLIC_URL + '/assets/w02.webp';

// --- SOCIAL MEDIA LINKS ---
const facebookUrl = 'https://facebook.com/profile.php?id=61579732629519';
const tiktokUrl = 'https://tiktok.com/@sannysworld09';
const youtubeUrl = 'https://www.youtube.com/@sannyworld09';

export default function LandingPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyle />
      <PageContainer loaded={isLoaded}>
        <ContentCard>
          <LogoImage src={logoUrl} alt="Sanny's World Logo" />
          <Description>
            Welcome to <HighlightText>Sanny's World</HighlightText>! Join us for
            fun, music, and tasty treats. Follow us to stay updated!
          </Description>
          <SocialLinksContainer>
            <SocialLink href={facebookUrl} target="_blank" rel="noopener noreferrer">
              <FaFacebook size={28} />
            </SocialLink>
            <SocialLink href={tiktokUrl} target="_blank" rel="noopener noreferrer">
              <FaTiktok size={28} />
            </SocialLink>
            <SocialLink href={youtubeUrl} target="_blank" rel="noopener noreferrer">
              <FaYoutube size={28} />
            </SocialLink>
          </SocialLinksContainer>
          <WatermarkImage src={watermarkUrl} alt="Watermark" />
        </ContentCard>
        <WatermarkImage src={watermarkUrl} alt="Watermark" />
   
      </PageContainer>
    </>
  );
}

// --- ANIMATIONS ---
const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

// --- STYLED COMPONENTS ---
// These now get the theme automatically from the ThemeProvider in App.js
const PageContainer = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.main};
  color: ${({ theme }) => theme.colors.textPrimary};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  background-size: 200% 200%;
  animation: ${gradientAnimation} 15s ease infinite;
  opacity: ${({ loaded }) => (loaded ? 1 : 0)};
  transition: opacity 1.2s ease-in-out;
`;

const ContentCard = styled.div`
  max-width: 650px;
  width: 100%;
  padding: 40px;
  text-align: center;
  background: ${({ theme }) => theme.colors.cardBg};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 25px;
  border: 1px solid ${({ theme }) => theme.colors.cardBorder};
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 768px) {
    padding: 30px 25px;
  }
`;

const LogoImage = styled.img`
  width: 150px;
  height: auto;
  margin-bottom: 25px;
  animation: ${bounce} 2.5s infinite;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
`;

const BannerImage = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;
  border-radius: 16px;
  margin-bottom: 30px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  object-fit: cover;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 500px;
  margin: 0 auto 35px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const HighlightText = styled.span`
  color: ${({ theme }) => theme.colors.textHighlight};
  font-weight: 700;
`;

const SocialLinksContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 25px;
`;

const SocialLink = styled.a`
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: #333;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const WatermarkImage = styled.img`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  opacity: 0.3;
  pointer-events: none;
`;
