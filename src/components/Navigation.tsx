'use client';

import React from 'react';
import styled from 'styled-components';
import { useRouter, usePathname } from 'next/navigation';
import { Button, SkipLink } from '@/lib/styled-components';
import { theme } from '@/lib/theme';

const Nav = styled.nav`
  background: white;
  border-bottom: 1px solid ${theme.colors.gray[200]};
  padding: ${theme.spacing.md} 0;
  position: sticky;
  top: 0;
  z-index: 50;
  
  @media print {
    display: none;
  }
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (min-width: 768px) {
    padding: 0 ${theme.spacing.xl};
  }
`;

const Logo = styled.button`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.primary[600]};
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  
  &:hover {
    color: ${theme.colors.primary[700]};
  }
  
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary[500]};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.sm};
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  align-items: center;
  
  @media (max-width: 640px) {
    gap: ${theme.spacing.xs};
  }
`;

const NavButton = styled(Button)<{ isActive?: boolean }>`
  ${({ isActive }) => isActive && `
    background-color: ${theme.colors.primary[100]};
    color: ${theme.colors.primary[700]};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.primary[100]};
    }
  `}
  
  @media (max-width: 640px) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.fontSizes.sm};
  }
`;

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      <SkipLink href="#main-content">
        Skip to main content
      </SkipLink>
      
      <Nav role="navigation" aria-label="Main navigation">
        <NavContainer>
          <Logo 
            onClick={() => handleNavigation('/')}
            aria-label="Go to home page"
          >
            DISC Assessment
          </Logo>
          
          <NavLinks>
            <NavButton
              variant={isActive('/') ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleNavigation('/')}
              isActive={isActive('/')}
              aria-current={isActive('/') ? 'page' : undefined}
            >
              Home
            </NavButton>
            
            <NavButton
              variant={isActive('/about') ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleNavigation('/about')}
              isActive={isActive('/about')}
              aria-current={isActive('/about') ? 'page' : undefined}
            >
              About
            </NavButton>
            
            {process.env.NEXT_PUBLIC_ENABLE_ADMIN === 'true' && (
              <NavButton
                variant={isActive('/admin') ? 'primary' : 'outline'}
                size="sm"
                onClick={() => handleNavigation('/admin')}
                isActive={isActive('/admin')}
                aria-current={isActive('/admin') ? 'page' : undefined}
              >
                Admin
              </NavButton>
            )}
          </NavLinks>
        </NavContainer>
      </Nav>
    </>
  );
}