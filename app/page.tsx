'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  Monitor, 
  Play, 
  Pause, 
  Copy, 
  Check, 
  Sparkles, 
  Eye, 
  FileCode, 
  ExternalLink, 
  ChevronRight, 
  Rocket, 
  Star, 
  Shield, 
  Heart, 
  ShoppingBag, 
  Search, 
  Menu, 
  Sliders, 
  Volume2, 
  VolumeX,
  Code,
  Users,
  Image as ImageIcon,
  MousePointer,
  HelpCircle,
  Info,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// List of premium, looping stock video assets (royalty-free Pexels MP4 URLs)
const PREMIUM_VIDEO_PRESETS = [
  {
    id: 'abstract-gold',
    name: 'Luxury Abstract Gold',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-liquid-gold-swirling-background-48766-large.mp4',
    poster: 'https://picsum.photos/seed/gold/1200/800',
    category: 'Luxury'
  },
  {
    id: 'lifestyle-fashion',
    name: 'Luxury Apparel Model',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-glass-of-champagne-41481-large.mp4',
    poster: 'https://picsum.photos/seed/fashion/1200/800',
    category: 'Lifestyle'
  },
  {
    id: 'cozy-minimalist',
    name: 'Cozy Minimalist Interior',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-burning-candle-in-a-cozy-interior-43029-large.mp4',
    poster: 'https://picsum.photos/seed/cozy/1200/800',
    category: 'Interior'
  },
  {
    id: 'cyberpunk-tech',
    name: 'Neon Tech Cyberpunk',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-41857-large.mp4',
    poster: 'https://picsum.photos/seed/tech/1200/800',
    category: 'Tech'
  },
  {
    id: 'nature-drone',
    name: 'Cinematic Ocean Waves',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-top-aerial-shot-of-ocean-waves-crashing-on-coastline-48530-large.mp4',
    poster: 'https://picsum.photos/seed/ocean/1200/800',
    category: 'Nature'
  }
];

// Color & Gradient Overlays
const GRADIENT_PRESETS = [
  { id: 'none', name: 'Solid Text', class: 'text-white' },
  { id: 'rose-gold', name: 'Rose Gold', class: 'bg-gradient-to-r from-[#FFD3B6] via-[#FFAAA6] to-[#FF8B94] bg-clip-text text-transparent' },
  { id: 'cosmic-cyan', name: 'Cosmic Cyan', class: 'bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent' },
  { id: 'emerald', name: 'Deep Emerald', class: 'bg-gradient-to-r from-[#34d399] via-[#059669] to-[#10b981] bg-clip-text text-transparent' },
  { id: 'sand-dune', name: 'Desert Dune Gold', class: 'bg-gradient-to-r from-[#eab308] via-[#d97706] to-[#ca8a04] bg-clip-text text-transparent' },
  { id: 'sunset-glow', name: 'Sunset Amber', class: 'bg-gradient-to-r from-orange-400 via-rose-500 to-indigo-500 bg-clip-text text-transparent' }
];

export default function Home() {
  // Configurator States (reflecting settings shown in the Shopify admin panel screen)
  const [welcomeBadge, setWelcomeBadge] = useState('Cinema Grade Assets');
  const [headingText, setHeadingText] = useState('Capturing the Unseen Rhythm');
  const [headingGradient, setHeadingGradient] = useState('none');
  const [subheadingText, setSubheadingText] = useState('High-fidelity 8K footage for visionary creators. Access our exclusive library of pexel-grade landscapes and urban motion studies.');
  
  // Video and Media Settings
  const [selectedVideoType, setSelectedVideoType] = useState<'preset' | 'custom'>('preset');
  const [selectedPresetId, setSelectedPresetId] = useState('nature-drone');
  const [customVideoUrl, setCustomVideoUrl] = useState('https://www.youtube.com/watch?v=17X2088N7rY');
  const [fallbackImageUrl, setFallbackImageUrl] = useState('https://picsum.photos/seed/luxury/1920/1080');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Parallax & Layout Configuration
  const [parallaxIntensity, setParallaxIntensity] = useState(0.3); // 0 to 0.6
  const [overlayColor, setOverlayColor] = useState('#050505');
  const [overlayOpacity, setOverlayOpacity] = useState(40); // in percentage
  const [heroHeight, setHeroHeight] = useState<'compact' | 'standard' | 'tall' | 'fullscreen'>('standard');
  const [simulatedScroll, setSimulatedScroll] = useState(0); // 0 to 100 representing user scrolling state

  // Floating Badge Settings
  const [showFloatingBadge, setShowFloatingBadge] = useState(true);
  const [badgeTitle, setBadgeTitle] = useState('ProRes 4444');
  const [badgeSubtitle, setBadgeSubtitle] = useState('Format Standard');
  const [badgeIcon, setBadgeIcon] = useState('star');

  // Customer Avatars Settings (shown on the admin panel screen in the screenshot)
  const [showCustomerAvatars, setShowCustomerAvatars] = useState(true);
  const [customerCount, setCustomerCount] = useState('012 // 2026');
  const [customerLabel, setCustomerLabel] = useState('Volume Edition');

  // CTA Button Settings
  const [ctaText, setCtaText] = useState('Explore Collection');
  const [ctaUrl, setCtaUrl] = useState('/collections/all');
  const [ctaStyle, setCtaStyle] = useState<'solid' | 'outline' | 'minimal'>('solid');

  // Preview Device Mode
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  // Code Generation States
  const [activeCodeTab, setActiveCodeTab] = useState<'section' | 'custom-liquid' | 'guide'>('section');
  const [copySuccess, setCopySuccess] = useState(false);

  // Video URL parser
  const getEmbeddableVideoUrl = () => {
    if (selectedVideoType === 'preset') {
      const preset = PREMIUM_VIDEO_PRESETS.find(p => p.id === selectedPresetId);
      return { url: preset?.url || '', type: 'mp4' };
    }

    const url = customVideoUrl.trim();
    if (!url) return { url: '', type: 'none' };

    // YouTube regex
    const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const ytMatch = url.match(ytRegex);
    if (ytMatch) {
      return { url: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&loop=1&playlist=${ytMatch[1]}&controls=0&showinfo=0&rel=0&enablejsapi=1`, type: 'youtube' };
    }

    // Vimeo regex
    const vimeoRegex = /(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/;
    const vimeoMatch = url.match(vimeoRegex);
    if (vimeoMatch) {
      return { url: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1&loop=1&background=1`, type: 'vimeo' };
    }

    // Direct MP4 or other video formats
    if (url.endsWith('.mp4') || url.includes('.mp4?') || url.includes('mixkit.co')) {
      return { url, type: 'mp4' };
    }

    return { url, type: 'unknown' };
  };

  const parsedVideo = getEmbeddableVideoUrl();

  // Handle scroll simulation
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        // Calculate dynamic parallax based on window scroll for outer workspace, 
        // but let's also hook up the simulator slider for fine-grained testing.
        const scrolled = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll > 0) {
          const percentage = (scrolled / maxScroll) * 100;
          setSimulatedScroll(Math.min(percentage, 100));
        }
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const selectedPreset = PREMIUM_VIDEO_PRESETS.find(p => p.id === selectedPresetId) || PREMIUM_VIDEO_PRESETS[0];

  // Code Gen Helpers
  const getSelectedGradientClass = () => {
    const preset = GRADIENT_PRESETS.find(g => g.id === headingGradient);
    return preset ? preset.class : 'text-white';
  };

  const generateShopifySectionCode = () => {
    return `{%- comment -%}
  Vennix Premium Parallax Video Hero Section
  Packaged for Shopify OS 2.0 (Drop into sections/vennix-hero-video.liquid)
  Fully responsive, premium performance, lightweight native parallax loop.
{%- endcomment -%}

<style>
  #shopify-section-{{ section.id }} .vennix-hero-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    background-color: {{ section.settings.overlay_color }};
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.5s ease;
  }

  /* Responsive Heights */
  .vennix-height-compact { height: 450px; }
  .vennix-height-standard { height: 650px; }
  .vennix-height-tall { height: 850px; }
  .vennix-height-fullscreen { height: 100vh; }

  @media screen and (max-width: 767px) {
    .vennix-height-compact { height: 350px; }
    .vennix-height-standard { height: 500px; }
    .vennix-height-tall { height: 650px; }
    .vennix-height-fullscreen { height: 85vh; }
  }

  #shopify-section-{{ section.id }} .vennix-video-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 120%; /* Expanded for smooth parallax overflow */
    will-change: transform;
    transform: translateY(0);
    pointer-events: none;
  }

  #shopify-section-{{ section.id }} .vennix-video-media {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  #shopify-section-{{ section.id }} .vennix-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: {{ section.settings.overlay_color }};
    opacity: {{ section.settings.overlay_opacity | divided_by: 100.0 }};
    z-index: 2;
    pointer-events: none;
  }

  #shopify-section-{{ section.id }} .vennix-content-wrapper {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    text-align: center;
    color: #ffffff;
  }

  /* Custom Typography styling based on layout scheme */
  #shopify-section-{{ section.id }} .vennix-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 16px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 24px;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  #shopify-section-{{ section.id }} .vennix-title {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin-bottom: 20px;
    font-family: var(--font-heading, "Playfair Display", serif);
  }

  /* Premium gradient selections parsed natively */
  #shopify-section-{{ section.id }} .vennix-gradient-text {
    background: ${headingGradient === 'rose-gold' ? 'linear-gradient(90deg, #FFD3B6 0%, #FFAAA6 50%, #FF8B94 100%)' :
                  headingGradient === 'cosmic-cyan' ? 'linear-gradient(90deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)' :
                  headingGradient === 'emerald' ? 'linear-gradient(90deg, #34d399 0%, #059669 50%, #10b981 100%)' :
                  headingGradient === 'sand-dune' ? 'linear-gradient(90deg, #eab308 0%, #d97706 50%, #ca8a04 100%)' :
                  headingGradient === 'sunset-glow' ? 'linear-gradient(90deg, #FF7E40 0%, #FF2E93 50%, #6100FF 100%)' : ''};
    ${headingGradient !== 'none' ? '-webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;' : ''}
  }

  #shopify-section-{{ section.id }} .vennix-subheading {
    font-size: clamp(1rem, 2.5vw, 1.25rem);
    line-height: 1.6;
    max-width: 650px;
    margin: 0 auto 36px;
    color: rgba(255, 255, 255, 0.75);
    font-weight: 300;
  }

  /* Interactive Button Style */
  #shopify-section-{{ section.id }} .vennix-cta-button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 16px 36px;
    border-radius: ${ctaStyle === 'solid' ? '8px' : '4px'};
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.05em;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    cursor: pointer;
    text-decoration: none;
    text-transform: uppercase;
  }

  #shopify-section-{{ section.id }} .btn-solid {
    background-color: #ffffff;
    color: #0b0f19;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  }

  #shopify-section-{{ section.id }} .btn-solid:hover {
    background-color: rgba(255, 255, 255, 0.9);
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(255,255,255,0.2);
  }

  #shopify-section-{{ section.id }} .btn-outline {
    background-color: transparent;
    color: #ffffff;
    border: 1.5px solid #ffffff;
  }

  #shopify-section-{{ section.id }} .btn-outline:hover {
    background-color: #ffffff;
    color: #0b0f19;
    transform: translateY(-2px);
  }

  #shopify-section-{{ section.id }} .btn-minimal {
    background-color: transparent;
    color: #ffffff;
    padding: 12px 16px;
    border-bottom: 2px solid rgba(255,255,255,0.4);
    border-radius: 0;
  }

  #shopify-section-{{ section.id }} .btn-minimal:hover {
    border-bottom-color: #ffffff;
    gap: 14px;
  }

  /* Floating Badges Overlay (As requested by user screenshot context) */
  #shopify-section-{{ section.id }} .vennix-floating-badge {
    position: absolute;
    bottom: 40px;
    left: 40px;
    z-index: 11;
    background: rgba(11, 15, 25, 0.65);
    border: 1.5px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    animation: slideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media screen and (max-width: 767px) {
    #shopify-section-{{ section.id }} .vennix-floating-badge {
      bottom: 24px;
      left: 24px;
      padding: 10px 14px;
      border-radius: 12px;
    }
  }

  #shopify-section-{{ section.id }} .badge-icon-container {
    background: rgba(255, 255, 255, 0.1);
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }

  #shopify-section-{{ section.id }} .badge-meta {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  #shopify-section-{{ section.id }} .badge-title {
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
    margin: 0;
  }

  #shopify-section-{{ section.id }} .badge-sub {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin: 0;
  }

  /* Social proof customer avatar badge */
  #shopify-section-{{ section.id }} .vennix-avatars-badge {
    position: absolute;
    bottom: 40px;
    right: 40px;
    z-index: 11;
    background: rgba(11, 15, 25, 0.65);
    border: 1.5px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    padding: 12px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  @media screen and (max-width: 767px) {
    #shopify-section-{{ section.id }} .vennix-avatars-badge {
      bottom: 24px;
      right: 24px;
      padding: 8px 12px;
      gap: 8px;
    }
  }

  #shopify-section-{{ section.id }} .avatar-stack {
    display: flex;
    align-items: center;
  }

  #shopify-section-{{ section.id }} .avatar-item {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid #0b0f19;
    margin-left: -8px;
    background-size: cover;
    background-position: center;
  }
  #shopify-section-{{ section.id }} .avatar-item:first-child {
    margin-left: 0;
  }

  #shopify-section-{{ section.id }} .avatars-info {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  #shopify-section-{{ section.id }} .avatars-count {
    font-size: 12px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1;
  }

  #shopify-section-{{ section.id }} .avatars-label {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
  }

  /* Animations */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-30px); }
    to { opacity: 1; transform: translateX(0); }
  }
</style>

<div class="vennix-hero-container vennix-height-{{ section.settings.hero_height }}" id="VennixHero-{{ section.id }}">
  <div class="vennix-overlay"></div>
  
  <div class="vennix-video-wrapper" id="VennixVideoWrapper-{{ section.id }}">
    {%- if section.settings.video_url contains 'youtube' or section.settings.video_url contains 'youtu.be' -%}
      {%- assign video_id = section.settings.video_url | split: 'v=' | last | split: '&' | first -%}
      <iframe class="vennix-video-media" 
              src="https://www.youtube.com/embed/{{ video_id }}?autoplay=1&mute=1&loop=1&playlist={{ video_id }}&controls=0&showinfo=0&rel=0&enablejsapi=1" 
              frameborder="0" 
              allow="autoplay; encrypted-media" 
              allowfullscreen></iframe>
    {%- elsif section.settings.video_url contains 'vimeo' -%}
      {%- assign video_id = section.settings.video_url | split: 'vimeo.com/' | last | split: '?' | first -%}
      <iframe class="vennix-video-media" 
              src="https://player.vimeo.com/video/{{ video_id }}?autoplay=1&muted=1&loop=1&background=1" 
              frameborder="0" 
              allow="autoplay; fullscreen" 
              allowfullscreen></iframe>
    {%- elsif section.settings.video_url != blank -%}
      <video class="vennix-video-media" autoplay muted loop playsinline poster="{{ section.settings.fallback_image | image_url: width: 1920 }}">
        <source src="{{ section.settings.video_url }}" type="video/mp4">
      </video>
    {%- elsif section.settings.fallback_image != blank -%}
      <img src="{{ section.settings.fallback_image | image_url: width: 1920 }}" class="vennix-video-media" alt="Fallback background">
    {%- else -%}
      <img src="https://picsum.photos/seed/luxury/1920/1080" class="vennix-video-media" alt="Fallback default background">
    {%- endif -%}
  </div>

  <div class="vennix-content-wrapper">
    {%- if section.settings.welcome_badge != blank -%}
      <div class="vennix-badge">
        <span>✦</span> {{ section.settings.welcome_badge }} <span>✦</span>
      </div>
    {%- endif -%}

    {%- if section.settings.heading_text != blank -%}
      <h2 class="vennix-title">
        <span class="vennix-gradient-text">{{ section.settings.heading_text }}</span>
      </h2>
    {%- endif -%}

    {%- if section.settings.subheading_text != blank -%}
      <p class="vennix-subheading">{{ section.settings.subheading_text }}</p>
    {%- endif -%}

    {%- if section.settings.cta_text != blank -%}
      <a href="{{ section.settings.cta_url }}" class="vennix-cta-button btn-{{ section.settings.cta_style }}">
        {{ section.settings.cta_text }} <span style="font-size: 1.1em">→</span>
      </a>
    {%- endif -%}
  </div>

  {%- if section.settings.show_floating_badge -%}
    <div class="vennix-floating-badge">
      <div class="badge-icon-container">
        {%- if section.settings.badge_icon == 'rocket' -%}🚀
        {%- elsif section.settings.badge_icon == 'star' -%}⭐
        {%- elsif section.settings.badge_icon == 'shield' -%}🛡️
        {%- elsif section.settings.badge_icon == 'heart' -%}❤️
        {%- else -%}✦{%- endif -%}
      </div>
      <div class="badge-meta">
        <p class="badge-title">{{ section.settings.badge_title }}</p>
        <p class="badge-sub">{{ section.settings.badge_subtitle }}</p>
      </div>
    </div>
  {%- endif -%}

  {%- if section.settings.show_customer_avatars -%}
    <div class="vennix-avatars-badge">
      <div class="avatar-stack">
        <div class="avatar-item" style="background-image: url('https://picsum.photos/id/64/100/100')"></div>
        <div class="avatar-item" style="background-image: url('https://picsum.photos/id/65/100/100')"></div>
        <div class="avatar-item" style="background-image: url('https://picsum.photos/id/1012/100/100')"></div>
      </div>
      <div class="avatars-info">
        <span class="avatars-count">{{ section.settings.customer_count }}</span>
        <span class="avatars-label">{{ section.settings.customer_label }}</span>
      </div>
    </div>
  {%- endif -%}
</div>

<script>
  document.addEventListener('DOMContentLoaded', function() {
    var wrapper = document.getElementById('VennixVideoWrapper-{{ section.id }}');
    if (!wrapper) return;

    var intensity = parseFloat({{ section.settings.parallax_intensity }});
    if (intensity === 0) return;

    window.addEventListener('scroll', function() {
      var rect = wrapper.parentElement.getBoundingClientRect();
      var scrollBottom = window.scrollY + window.innerHeight;
      var elemTop = window.scrollY + rect.top;

      if (scrollBottom >= elemTop && window.scrollY <= elemTop + rect.height) {
        var relativeScroll = window.scrollY - elemTop;
        var yPos = relativeScroll * intensity;
        wrapper.style.transform = 'translate3d(0, ' + yPos + 'px, 0)';
      }
    });
  });
</script>

{% schema %}
{
  "name": "Vennix Hero Video",
  "settings": [
    {
      "type": "text",
      "id": "welcome_badge",
      "label": "Welcome Badge Text",
      "default": "${welcomeBadge}"
    },
    {
      "type": "text",
      "id": "heading_text",
      "label": "Heading Text",
      "default": "${headingText}"
    },
    {
      "type": "textarea",
      "id": "subheading_text",
      "label": "Subheading Text",
      "default": "${subheadingText}"
    },
    {
      "type": "text",
      "id": "video_url",
      "label": "Video URL (YouTube, Vimeo, or direct MP4)",
      "default": "${selectedVideoType === 'preset' ? selectedPreset.url : customVideoUrl}"
    },
    {
      "type": "image_picker",
      "id": "fallback_image",
      "label": "Fallback Background Image"
    },
    {
      "type": "select",
      "id": "hero_height",
      "label": "Section Height",
      "options": [
        { "value": "compact", "label": "Compact (450px)" },
        { "value": "standard", "label": "Standard (650px)" },
        { "value": "tall", "label": "Tall (850px)" },
        { "value": "fullscreen", "label": "Full Screen (100vh)" }
      ],
      "default": "${heroHeight}"
    },
    {
      "type": "color",
      "id": "overlay_color",
      "label": "Overlay Dark Color",
      "default": "${overlayColor}"
    },
    {
      "type": "range",
      "id": "overlay_opacity",
      "min": 0,
      "max": 95,
      "step": 5,
      "unit": "%",
      "label": "Overlay Dark Opacity",
      "default": ${overlayOpacity}
    },
    {
      "type": "select",
      "id": "parallax_intensity",
      "label": "Parallax Speed",
      "options": [
        { "value": "0", "label": "Disabled (Static)" },
        { "value": "0.15", "label": "Subtle (0.15x)" },
        { "value": "0.30", "label": "Normal (0.3x)" },
        { "value": "0.45", "label": "Strong (0.45x)" }
      ],
      "default": "${parallaxIntensity.toFixed(2)}"
    },
    {
      "type": "header",
      "content": "Call-To-Action Button"
    },
    {
      "type": "text",
      "id": "cta_text",
      "label": "Button Label",
      "default": "${ctaText}"
    },
    {
      "type": "url",
      "id": "cta_url",
      "label": "Button Link"
    },
    {
      "type": "select",
      "id": "cta_style",
      "label": "Button Style",
      "options": [
        { "value": "solid", "label": "Solid Luxury White" },
        { "value": "outline", "label": "Elegant Outline" },
        { "value": "minimal", "label": "Minimal Underline Link" }
      ],
      "default": "${ctaStyle}"
    },
    {
      "type": "header",
      "content": "Floating Content Badge"
    },
    {
      "type": "checkbox",
      "id": "show_floating_badge",
      "label": "Show Floating Info Badge",
      "default": ${showFloatingBadge}
    },
    {
      "type": "text",
      "id": "badge_title",
      "label": "Badge Title",
      "default": "${badgeTitle}"
    },
    {
      "type": "text",
      "id": "badge_subtitle",
      "label": "Badge Subtitle",
      "default": "${badgeSubtitle}"
    },
    {
      "type": "select",
      "id": "badge_icon",
      "label": "Badge Icon",
      "options": [
        { "value": "rocket", "label": "🚀 Rocket" },
        { "value": "star", "label": "⭐ Star" },
        { "value": "shield", "label": "🛡️ Secure" },
        { "value": "heart", "label": "❤️ Favorite" }
      ],
      "default": "${badgeIcon}"
    },
    {
      "type": "header",
      "content": "Customer Avatars (Social Proof)"
    },
    {
      "type": "checkbox",
      "id": "show_customer_avatars",
      "label": "Show Social Proof Avatars",
      "default": ${showCustomerAvatars}
    },
    {
      "type": "text",
      "id": "customer_count",
      "label": "Customer Count",
      "default": "${customerCount}"
    },
    {
      "type": "text",
      "id": "customer_label",
      "label": "Customer Label",
      "default": "${customerLabel}"
    }
  ],
  "presets": [
    {
      "name": "Vennix Parallax Video Hero",
      "category": "Video"
    }
  ]
}
{% endschema %}`;
  };

  const generateCustomLiquidCode = () => {
    const videoUrl = selectedVideoType === 'preset' ? selectedPreset.url : customVideoUrl;
    
    // Self-contained custom liquid with inline styles & script for dropping directly into Custom Liquid block or index.liquid
    return `<div class="v-hero-block" id="VBlock-${Math.random().toString(36).substr(2, 9)}">
  <div class="v-hero-overlay"></div>
  
  <div class="v-hero-video-wrapper">
    ${parsedVideo.type === 'youtube' ? `
    <iframe class="v-hero-media" 
            src="${parsedVideo.url}" 
            frameborder="0" 
            allow="autoplay; encrypted-media" 
            allowfullscreen></iframe>` : 
    parsedVideo.type === 'vimeo' ? `
    <iframe class="v-hero-media" 
            src="${parsedVideo.url}" 
            frameborder="0" 
            allow="autoplay; fullscreen" 
            allowfullscreen></iframe>` : `
    <video class="v-hero-media" autoplay muted loop playsinline poster="${fallbackImageUrl}">
      <source src="${videoUrl}" type="video/mp4">
    </video>`}
  </div>

  <div class="v-hero-content">
    ${welcomeBadge ? `<div class="v-hero-welcome">✦ ${welcomeBadge} ✦</div>` : ''}
    ${headingText ? `
    <h2 class="v-hero-title">
      <span class="v-hero-gradient">${headingText}</span>
    </h2>` : ''}
    ${subheadingText ? `<p class="v-hero-subtitle">${subheadingText}</p>` : ''}
    ${ctaText ? `<a href="${ctaUrl}" class="v-hero-btn v-btn-${ctaStyle}">${ctaText} →</a>` : ''}
  </div>

  ${showFloatingBadge ? `
  <div class="v-hero-floating">
    <div class="v-icon-box">
      ${badgeIcon === 'rocket' ? '🚀' : badgeIcon === 'star' ? '⭐' : badgeIcon === 'shield' ? '🛡️' : '❤️'}
    </div>
    <div class="v-badge-text">
      <span class="v-badge-title">${badgeTitle}</span>
      <span class="v-badge-subtitle">${badgeSubtitle}</span>
    </div>
  </div>` : ''}

  ${showCustomerAvatars ? `
  <div class="v-hero-avatars">
    <div class="v-avatar-list">
      <div class="v-avatar" style="background-image: url('https://picsum.photos/id/64/100/100')"></div>
      <div class="v-avatar" style="background-image: url('https://picsum.photos/id/65/100/100')"></div>
      <div class="v-avatar" style="background-image: url('https://picsum.photos/id/1012/100/100')"></div>
    </div>
    <div class="v-avatar-meta">
      <span class="v-avatar-num">${customerCount}</span>
      <span class="v-avatar-label">${customerLabel}</span>
    </div>
  </div>` : ''}
</div>

<style>
  .v-hero-block {
    position: relative;
    width: 100%;
    height: ${heroHeight === 'compact' ? '450px' : heroHeight === 'standard' ? '650px' : heroHeight === 'tall' ? '850px' : '100vh'};
    overflow: hidden;
    background-color: ${overlayColor};
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  @media (max-width: 767px) {
    .v-hero-block {
      height: ${heroHeight === 'compact' ? '350px' : heroHeight === 'standard' ? '500px' : heroHeight === 'tall' ? '650px' : '80vh'};
    }
  }
  .v-hero-overlay {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: ${overlayColor};
    opacity: ${overlayOpacity / 100};
    z-index: 2;
    pointer-events: none;
  }
  .v-hero-video-wrapper {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 120%;
    transform: translateY(0);
    will-change: transform;
    pointer-events: none;
    z-index: 1;
  }
  .v-hero-media {
    width: 100%; height: 100%; object-fit: cover;
  }
  .v-hero-content {
    position: relative;
    z-index: 5;
    text-align: center;
    max-width: 800px;
    padding: 0 20px;
  }
  .v-hero-welcome {
    font-size: 11px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.9);
    margin-bottom: 20px;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.15);
    padding: 6px 14px;
    border-radius: 99px;
    display: inline-block;
    backdrop-filter: blur(5px);
  }
  .v-hero-title {
    font-size: clamp(2.2rem, 5.5vw, 4rem);
    font-weight: 800;
    line-height: 1.15;
    margin-bottom: 20px;
    letter-spacing: -0.01em;
  }
  .v-hero-gradient {
    ${headingGradient === 'none' ? 'color: #ffffff;' : `
    background: ${headingGradient === 'rose-gold' ? 'linear-gradient(90deg, #FFD3B6, #FFAAA6, #FF8B94)' :
                  headingGradient === 'cosmic-cyan' ? 'linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)' :
                  headingGradient === 'emerald' ? 'linear-gradient(90deg, #34d399, #059669, #10b981)' :
                  headingGradient === 'sand-dune' ? 'linear-gradient(90deg, #eab308, #d97706, #ca8a04)' :
                  headingGradient === 'sunset-glow' ? 'linear-gradient(90deg, #FF7E40, #FF2E93, #6100FF)' : 'white'};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    `}
  }
  .v-hero-subtitle {
    font-size: clamp(1rem, 2.2vw, 1.2rem);
    color: rgba(255,255,255,0.78);
    margin-bottom: 30px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    font-weight: 300;
    line-height: 1.5;
  }
  .v-hero-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 32px;
    font-weight: 600;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-decoration: none;
    transition: all 0.3s ease;
  }
  .v-btn-solid {
    background: #ffffff;
    color: #0b0f19;
    border-radius: 6px;
  }
  .v-btn-solid:hover {
    transform: translateY(-2px);
    opacity: 0.95;
    box-shadow: 0 4px 15px rgba(255,255,255,0.25);
  }
  .v-btn-outline {
    background: transparent;
    color: #ffffff;
    border: 1.5px solid #ffffff;
    border-radius: 6px;
  }
  .v-btn-outline:hover {
    background: #ffffff;
    color: #0b0f19;
    transform: translateY(-2px);
  }
  .v-btn-minimal {
    background: transparent;
    color: #ffffff;
    padding: 10px 0;
    border-bottom: 2px solid rgba(255,255,255,0.35);
  }
  .v-btn-minimal:hover {
    border-bottom-color: #ffffff;
    gap: 12px;
  }
  .v-hero-floating {
    position: absolute;
    bottom: 30px;
    left: 30px;
    z-index: 5;
    background: rgba(11,15,25,0.7);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    backdrop-filter: blur(10px);
  }
  .v-icon-box {
    font-size: 16px;
    background: rgba(255,255,255,0.08);
    width: 32px; height: 32px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .v-badge-text {
    display: flex; flex-direction: column; text-align: left;
  }
  .v-badge-title {
    font-size: 12px; font-weight: 700; color: #ffffff; line-height: 1.2;
  }
  .v-badge-subtitle {
    font-size: 9px; color: rgba(255,255,255,0.5);
  }
  .v-hero-avatars {
    position: absolute;
    bottom: 30px;
    right: 30px;
    z-index: 5;
    background: rgba(11,15,25,0.7);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    backdrop-filter: blur(10px);
  }
  .v-avatar-list {
    display: flex; align-items: center;
  }
  .v-avatar {
    width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid #0b0f19; margin-left: -6px;
    background-size: cover; background-position: center;
  }
  .v-avatar:first-child { margin-left: 0; }
  .v-avatar-meta {
    display: flex; flex-direction: column; text-align: left;
  }
  .v-avatar-num {
    font-size: 11px; font-weight: 700; color: #ffffff; line-height: 1.1;
  }
  .v-avatar-label {
    font-size: 8px; color: rgba(255,255,255,0.5);
  }
  @media (max-width: 767px) {
    .v-hero-floating { bottom: 20px; left: 20px; padding: 8px 12px; }
    .v-hero-avatars { bottom: 20px; right: 20px; padding: 8px 12px; }
  }
</style>

<script>
  (function() {
    var b = document.querySelector('.v-hero-block');
    if (!b) return;
    var w = b.querySelector('.v-hero-video-wrapper');
    var speed = ${parallaxIntensity};
    if (speed === 0 || !w) return;
    window.addEventListener('scroll', function() {
      var r = b.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        w.style.transform = 'translate3d(0, ' + (-r.top * speed) + 'px, 0)';
      }
    });
  })();
</script>`;
  };

  const currentPresetVideo = PREMIUM_VIDEO_PRESETS.find(p => p.id === selectedPresetId) || PREMIUM_VIDEO_PRESETS[0];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-white/20 relative">
      {/* Visual Texture Background Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)] opacity-30 z-0"></div>
      
      {/* Premium Header */}
      <header className="border-b border-white/10 bg-[#050505]/95 backdrop-blur-md sticky top-0 z-50 px-8 py-5 flex items-center justify-between relative">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg shadow-white/5 transition-transform hover:rotate-45 duration-700">
            <div className="w-2.5 h-2.5 bg-black rotate-45"></div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold tracking-tighter text-xl uppercase font-sans text-white">Vennix.</span>
              <span className="text-[9px] uppercase font-mono tracking-[0.2em] bg-white/15 text-white/90 px-2 py-0.5 rounded font-bold">STUDIO</span>
            </div>
            <p className="text-[10px] text-white/50 uppercase tracking-[0.1em] font-sans">Premium Shopify Video Hero Suite</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href="https://shopify.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white/75 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10"
          >
            Shopify Docs <ExternalLink className="w-3 h-3" />
          </a>
          <span className="h-6 w-[1px] bg-white/10 hidden sm:inline"></span>
          <div className="flex items-center gap-2 bg-white/5 text-white text-[11px] tracking-[0.1em] uppercase font-mono px-3.5 py-1.5 rounded-full border border-white/15 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            Shopify OS 2.0 Ready
          </div>
        </div>
      </header>

      {/* Main Responsive Grid Layout */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative z-10">
        
        {/* LEFT COLUMN: Premium Shopify Customizer Dashboard Settings */}
        <section className="lg:col-span-5 xl:col-span-4 bg-[#0a0a0a] border-r border-white/10 flex flex-col h-[calc(100vh-83px)] overflow-y-auto custom-scrollbar">
          
          {/* Customizer Sticky Header */}
          <div className="p-6 border-b border-white/10 bg-[#0a0a0a]/90 sticky top-0 z-10 backdrop-blur-sm flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <Sliders className="w-4 h-4 text-white/80" />
              <h2 className="font-bold text-xs tracking-[0.25em] uppercase text-white/90 font-sans">Theme Settings</h2>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-[0.15em] bg-white/5 text-white/70 px-2 py-1 rounded">vennix-hero.liquid</span>
          </div>

          <div className="p-6 space-y-8 pb-20">
            
            {/* 1. VIDEO SOURCE SECTION */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase font-sans tracking-[0.2em] font-bold text-white/80 flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-white/70" /> 1. Video or Image
                </label>
              </div>

              {/* Selector Mode Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedVideoType('preset')}
                  className={`py-1.5 px-3 rounded text-xs font-bold tracking-[0.1em] uppercase transition-all ${
                    selectedVideoType === 'preset'
                      ? 'bg-white text-black shadow-lg shadow-black/20'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Pexels Loops
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedVideoType('custom')}
                  className={`py-1.5 px-3 rounded text-xs font-bold tracking-[0.1em] uppercase transition-all ${
                    selectedVideoType === 'custom'
                      ? 'bg-white text-black shadow-lg shadow-black/20'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Custom Embed
                </button>
              </div>

              {selectedVideoType === 'preset' ? (
                <div className="space-y-3">
                  <span className="text-xs text-white/50 block font-medium uppercase tracking-wider">Select a premium background loop:</span>
                  <div className="grid grid-cols-1 gap-2">
                    {PREMIUM_VIDEO_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedPresetId(preset.id);
                          // Reset fallback image if changing preset
                          setFallbackImageUrl(preset.poster);
                        }}
                        className={`p-3.5 rounded-lg text-left border text-xs transition-all flex items-center justify-between ${
                          selectedPresetId === preset.id
                            ? 'bg-white/10 border-white text-white shadow-xl shadow-black/30'
                            : 'bg-white/5 border-white/10 text-white/85 hover:border-white/30 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold tracking-wide">{preset.name}</span>
                          <span className="text-[9px] text-white/40 font-mono uppercase tracking-widest">{preset.category}</span>
                        </div>
                        <span className="text-[9px] font-mono bg-white/15 px-2 py-0.5 rounded text-white/85 uppercase tracking-wider">Looping MP4</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 animate-fadeIn">
                  <div className="space-y-1.5">
                    <span className="text-xs text-white/80 block uppercase tracking-wider">Video URL</span>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
                      value={customVideoUrl}
                      onChange={(e) => setCustomVideoUrl(e.target.value)}
                      placeholder="Paste a YouTube, Vimeo, or direct .mp4 link"
                    />
                    <span className="text-[10px] text-white/45 block leading-tight tracking-wide">
                      Paste a YouTube/Vimeo link. The generator automatically strips parameters and structures the mute/autoplay background loop safely.
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs text-white/80 block uppercase tracking-wider">Fallback image URL</span>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
                      value={fallbackImageUrl}
                      onChange={(e) => setFallbackImageUrl(e.target.value)}
                      placeholder="HTTPS image link (fallback if video fails)"
                    />
                  </div>
                </div>
              )}
            </div>

            <hr className="border-white/10" />

            {/* 2. TEXT & TYPOGRAPHY SECTION */}
            <div className="space-y-4">
              <label className="text-xs uppercase font-sans tracking-[0.2em] font-bold text-white/80 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-white/70" /> 2. Hero Typography
              </label>

              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <span className="text-xs text-white/80 block uppercase tracking-wider">Welcome Badge Text</span>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
                    value={welcomeBadge}
                    onChange={(e) => setWelcomeBadge(e.target.value)}
                    placeholder="e.g., NEW SEASON LIVE"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs text-white/80 block uppercase tracking-wider">Main Heading Text</span>
                  <textarea
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition resize-none"
                    value={headingText}
                    onChange={(e) => setHeadingText(e.target.value)}
                    placeholder="e.g., Elevate Your Everyday Life"
                  />
                </div>

                {/* Heading Luxury Gradient Select */}
                <div className="space-y-2">
                  <span className="text-xs text-white/80 block uppercase tracking-wider">Heading Color Blend</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {GRADIENT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setHeadingGradient(preset.id)}
                        className={`p-2 rounded text-[10px] text-center font-bold uppercase tracking-wider border transition-all ${
                          headingGradient === preset.id
                            ? 'bg-white text-black border-white shadow-lg'
                            : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs text-white/80 block uppercase tracking-wider">Subheading Description</span>
                  <textarea
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition resize-none"
                    value={subheadingText}
                    onChange={(e) => setSubheadingText(e.target.value)}
                    placeholder="e.g., Premium essentials for tech, fashion and home."
                  />
                </div>
              </div>
            </div>

            <hr className="border-white/10" />

            {/* 3. CTA SETTINGS */}
            <div className="space-y-4">
              <label className="text-xs uppercase font-sans tracking-[0.2em] font-bold text-white/80 flex items-center gap-1.5">
                <MousePointer className="w-3.5 h-3.5 text-white/70" /> 3. Call-To-Action (CTA)
              </label>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <span className="text-xs text-white/80 block uppercase tracking-wider">Button Label</span>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
                      value={ctaText}
                      onChange={(e) => setCtaText(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs text-white/80 block uppercase tracking-wider">Button Link</span>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
                      value={ctaUrl}
                      onChange={(e) => setCtaUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-white/80 block uppercase tracking-wider">Button Aesthetics</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['solid', 'outline', 'minimal'] as const).map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setCtaStyle(style)}
                        className={`py-2 px-2.5 rounded text-[10px] text-center font-bold uppercase tracking-wider border transition-all ${
                          ctaStyle === style
                            ? 'bg-white text-black border-white shadow-lg'
                            : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-white/10" />

            {/* 4. OVERLAYS & PARALLAX */}
            <div className="space-y-4">
              <label className="text-xs uppercase font-sans tracking-[0.2em] font-bold text-white/80 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-white/70" /> 4. Parallax & Overlay
              </label>

              <div className="space-y-4 bg-[#0c0c0c] p-4 rounded-xl border border-white/10">
                {/* Parallax Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/85 font-medium uppercase tracking-wide">Parallax Scroll Speed</span>
                    <span className="text-xs font-mono font-semibold text-white bg-white/15 px-1.5 py-0.5 rounded">{parallaxIntensity === 0 ? 'Disabled' : `${parallaxIntensity}x`}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="0.6"
                    step="0.1"
                    className="w-full accent-white bg-white/10 rounded-lg appearance-none h-1 cursor-pointer"
                    value={parallaxIntensity}
                    onChange={(e) => setParallaxIntensity(parseFloat(e.target.value))}
                  />
                  <span className="text-[10px] text-white/40 block leading-tight tracking-wide">
                    Multiplies translation relative to page scroll. 0.3x is optimal for premium, non-disorienting luxury effects.
                  </span>
                </div>

                {/* Overlay Opacity Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/85 font-medium uppercase tracking-wide">Overlay Tint Opacity</span>
                    <span className="text-xs font-mono font-semibold text-white bg-white/15 px-1.5 py-0.5 rounded">{overlayOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    step="5"
                    className="w-full accent-white bg-white/10 rounded-lg appearance-none h-1 cursor-pointer"
                    value={overlayOpacity}
                    onChange={(e) => setOverlayOpacity(parseInt(e.target.value))}
                  />
                  <span className="text-[10px] text-white/40 block tracking-wide">
                    Higher opacity ensures correct text-overlay contrast, rendering typography super legible.
                  </span>
                </div>

                {/* Overlay Color Select */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-wider text-white/50 block">Color Palette Tint</span>
                    <select
                      className="w-full bg-[#050505] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-white"
                      value={overlayColor}
                      onChange={(e) => setOverlayColor(e.target.value)}
                    >
                      <option value="#050505">Cinema Black</option>
                      <option value="#0a0a0f">Deep Charcoal</option>
                      <option value="#101015">Lux Graphite</option>
                      <option value="#1a1210">Warm Chestnut</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-wider text-white/50 block">Section Height</span>
                    <select
                      className="w-full bg-[#050505] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-white"
                      value={heroHeight}
                      onChange={(e) => setHeroHeight(e.target.value as any)}
                    >
                      <option value="compact">Compact (450px)</option>
                      <option value="standard">Standard (650px)</option>
                      <option value="tall">Tall (850px)</option>
                      <option value="fullscreen">Full Screen (100vh)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-white/10" />

            {/* 5. FLOATING EXTRA BADGES */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase font-sans tracking-[0.2em] font-bold text-white/80 flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-white/70" /> 5. Floating Trust Badges
                </label>
              </div>

              {/* Badge A Toggle & Inputs */}
              <div className="bg-[#0c0c0c] p-4 rounded-xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">Interactive Floating Badge</span>
                    <span className="text-[10px] text-white/40">Adds premium store-front detail badge</span>
                  </div>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-white bg-black border-white/10 focus:ring-0 accent-white"
                    checked={showFloatingBadge}
                    onChange={(e) => setShowFloatingBadge(e.target.checked)}
                  />
                </div>

                {showFloatingBadge && (
                  <div className="space-y-3 border-t border-white/10 pt-3 animate-fadeIn">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] text-white/50 block uppercase tracking-wider">Badge Header</span>
                        <input
                          type="text"
                          className="w-full bg-[#050505] border border-white/10 rounded p-1.5 text-xs text-white focus:outline-none focus:border-white"
                          value={badgeTitle}
                          onChange={(e) => setBadgeTitle(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-white/50 block uppercase tracking-wider">Badge Subtext</span>
                        <input
                          type="text"
                          className="w-full bg-[#050505] border border-white/10 rounded p-1.5 text-xs text-white focus:outline-none focus:border-white"
                          value={badgeSubtitle}
                          onChange={(e) => setBadgeSubtitle(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-white/50 block uppercase tracking-wider mb-1">Badge Symbol</span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          { id: 'rocket', label: '🚀 Rocket' },
                          { id: 'star', label: '⭐ Premium' },
                          { id: 'shield', label: '🛡️ Secure' },
                          { id: 'heart', label: '❤️ Love' }
                        ].map((iconItem) => (
                          <button
                            key={iconItem.id}
                            type="button"
                            onClick={() => setBadgeIcon(iconItem.id)}
                            className={`p-1.5 text-[10px] rounded border text-center font-bold uppercase tracking-wider transition-all ${
                              badgeIcon === iconItem.id
                                ? 'bg-white text-black border-white shadow-md'
                                : 'bg-[#050505] border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {iconItem.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Badge B: Customer Avatars */}
              <div className="bg-[#0c0c0c] p-4 rounded-xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">Show Customer Avatars</span>
                    <span className="text-[10px] text-white/40">Add high-fidelity social-proof stack</span>
                  </div>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-white bg-black border-white/10 focus:ring-0 accent-white"
                    checked={showCustomerAvatars}
                    onChange={(e) => setShowCustomerAvatars(e.target.checked)}
                  />
                </div>

                {showCustomerAvatars && (
                  <div className="space-y-3 border-t border-white/10 pt-3 animate-fadeIn">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] text-white/50 block uppercase tracking-wider">Count shown</span>
                        <input
                          type="text"
                          className="w-full bg-[#050505] border border-white/10 rounded p-1.5 text-xs text-white focus:outline-none focus:border-white"
                          value={customerCount}
                          onChange={(e) => setCustomerCount(e.target.value)}
                          placeholder="e.g., 2k"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-white/50 block uppercase tracking-wider">Customer Label</span>
                        <input
                          type="text"
                          className="w-full bg-[#050505] border border-white/10 rounded p-1.5 text-xs text-white focus:outline-none focus:border-white"
                          value={customerLabel}
                          onChange={(e) => setCustomerLabel(e.target.value)}
                          placeholder="e.g., Happy customers"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* RIGHT COLUMN: Real-Time Live Preview Workspace & Generator Output */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col h-[calc(100vh-83px)] bg-[#050505]">
          
          {/* Top Panel: Device Toggle & Parallax Scroll Simulator */}
          <div className="p-5 bg-[#0a0a0a] border-b border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Viewport Toggles */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-white/50 uppercase tracking-wider font-sans flex items-center gap-1.5 font-bold">
                <Eye className="w-3.5 h-3.5 text-white/80" /> Previews:
              </span>
              <div className="flex bg-white/5 p-0.5 rounded border border-white/10">
                <button
                  type="button"
                  onClick={() => setDeviceMode('desktop')}
                  className={`flex items-center gap-1 px-4 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                    deviceMode === 'desktop'
                      ? 'bg-white text-black font-extrabold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceMode('mobile')}
                  className={`flex items-center gap-1 px-4 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                    deviceMode === 'mobile'
                      ? 'bg-white text-black font-extrabold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Mobile (Vennix Theme)
                </button>
              </div>
            </div>

            {/* Simulated Parallax scroll bar */}
            <div className="flex-1 max-w-xs flex items-center gap-3">
              <span className="text-[11px] text-white/50 uppercase tracking-wider font-sans flex items-center gap-1.5 shrink-0 font-bold">
                <Volume2 className="w-3.5 h-3.5 text-white/80" /> Parallax Demo:
              </span>
              <input
                type="range"
                min="0"
                max="100"
                className="w-full accent-white bg-white/10 rounded appearance-none h-1 cursor-pointer"
                value={simulatedScroll}
                onChange={(e) => setSimulatedScroll(parseInt(e.target.value))}
              />
              <span className="text-[11px] font-mono text-white/80 min-w-[32px] font-bold">{simulatedScroll}%</span>
            </div>

            {/* Autoplay controllers */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-2 rounded-lg border transition-all ${isPlaying ? 'bg-white/10 border-white text-white' : 'bg-white/5 border-white/10 text-white/50'}`}
                title={isPlaying ? "Pause Preview Video" : "Play Preview Video"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className={`p-2 rounded-lg border transition-all ${!isMuted ? 'bg-white/10 border-white text-white' : 'bg-white/5 border-white/10 text-white/50'}`}
                title={isMuted ? "Unmute Preview" : "Mute Preview"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Interactive Live Screen Simulation Workspace */}
          <div className="flex-1 p-8 flex items-center justify-center overflow-y-auto bg-[#050505] relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0,transparent_100%)] pointer-events-none z-0"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)] opacity-40 pointer-events-none z-0"></div>

            <div className={`transition-all duration-500 w-full relative z-10 ${
              deviceMode === 'mobile' 
                ? 'max-w-[380px] h-[680px] border-[12px] border-[#121212] rounded-[44px] shadow-2xl overflow-hidden bg-[#050505] flex flex-col relative' 
                : 'max-w-4xl h-[520px] rounded-2xl shadow-2xl overflow-hidden bg-[#050505] flex flex-col relative border border-white/10'
            }`}>
              {/* Device Notch / Screen header */}
              {deviceMode === 'mobile' && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-[#121212] rounded-b-2xl z-50 flex items-center justify-center">
                  <span className="w-3 h-3 rounded-full bg-black block"></span>
                </div>
              )}

              {/* Mock Shopify Theme Navigation Header */}
              <div className="bg-[#050505]/95 border-b border-white/10 py-4 px-6 flex items-center justify-between z-40 relative backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/80" />
                  <span className="font-extrabold text-xs tracking-[0.25em] text-white font-sans uppercase">Vennix</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <Search className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                  <div className="relative">
                    <ShoppingBag className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                    <span className="absolute -top-1.5 -right-1.5 bg-white text-[8px] text-black rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">0</span>
                  </div>
                </div>
              </div>

              {/* Real-time Dynamic Video Hero Block (Height adaptive) */}
              <div 
                className="relative overflow-hidden w-full flex-1 flex items-center justify-center text-center select-none"
                style={{ backgroundColor: overlayColor }}
              >
                {/* Simulated Overlay dark wash */}
                <div 
                  className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
                  style={{ 
                    backgroundColor: overlayColor, 
                    opacity: overlayOpacity / 100 
                  }}
                ></div>

                {/* Simulated Video Parallax Layer */}
                <div 
                  className="absolute inset-0 w-full h-[150%] transition-transform duration-100 ease-out"
                  style={{
                    transform: `translateY(${-simulatedScroll * parallaxIntensity * 1.5}px)`,
                    zIndex: 1
                  }}
                >
                  {isPlaying ? (
                    parsedVideo.type === 'mp4' && parsedVideo.url ? (
                      <video 
                        key={parsedVideo.url}
                        className="w-full h-full object-cover" 
                        autoPlay 
                        loop 
                        muted={isMuted}
                        playsInline
                      >
                        <source src={parsedVideo.url} type="video/mp4" />
                      </video>
                    ) : parsedVideo.type === 'youtube' && parsedVideo.url ? (
                      <iframe 
                        key={parsedVideo.url}
                        className="w-full h-full object-cover pointer-events-none scale-125" 
                        src={parsedVideo.url}
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      ></iframe>
                    ) : parsedVideo.type === 'vimeo' && parsedVideo.url ? (
                      <iframe 
                        key={parsedVideo.url}
                        className="w-full h-full object-cover pointer-events-none scale-125" 
                        src={parsedVideo.url}
                        frameBorder="0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-gray-400 gap-2 font-mono text-xs">
                        {/* Elegant fallback when link is parsed incorrectly or empty */}
                        <div className="border border-red-500/30 bg-red-500/10 p-4 rounded-xl max-w-xs">
                          <p className="text-red-400 font-bold mb-1">Video Placeholder</p>
                          <p className="text-[10px] text-gray-400 leading-tight">Using Fallback Image as background because the video link is unavailable or restricted.</p>
                        </div>
                        <img 
                          src={fallbackImageUrl} 
                          alt="Fallback backdrop"
                          className="w-full h-full object-cover absolute inset-0 -z-10"
                        />
                      </div>
                    )
                  ) : (
                    <img 
                      src={fallbackImageUrl} 
                      alt="Paused backdrop image fallback"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Content Elements Layer (Centered Overlay) */}
                <div className="relative z-20 px-6 max-w-lg mx-auto flex flex-col items-center justify-center gap-4 py-8">
                  {welcomeBadge && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/10 border border-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-semibold text-white inline-flex items-center gap-1.5 shadow-lg shadow-black/10"
                    >
                      <span>✦</span>
                      {welcomeBadge}
                      <span>✦</span>
                    </motion.div>
                  )}

                  {headingText && (
                    <motion.h1 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-3xl md:text-4xl font-extrabold tracking-tight font-jakarta leading-tight text-white"
                    >
                      <span className={getSelectedGradientClass()}>
                        {headingText}
                      </span>
                    </motion.h1>
                  )}

                  {subheadingText && (
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs md:text-sm text-gray-200 font-light max-w-sm"
                    >
                      {subheadingText}
                    </motion.p>
                  )}

                  {ctaText && (
                    <motion.a 
                      href={ctaUrl}
                      onClick={(e) => e.preventDefault()}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className={`inline-flex items-center gap-2 mt-2 px-6 py-3 font-semibold text-xs tracking-wider uppercase transition-all duration-300 ${
                        ctaStyle === 'solid' 
                          ? 'bg-white text-gray-900 rounded-lg hover:bg-gray-100 hover:-translate-y-0.5 shadow-xl shadow-black/25' 
                          : ctaStyle === 'outline' 
                          ? 'bg-transparent text-white border-2 border-white rounded-lg hover:bg-white hover:text-gray-900 hover:-translate-y-0.5' 
                          : 'bg-transparent text-white border-b-2 border-white/50 hover:border-white hover:gap-3 px-1 py-1 rounded-none'
                      }`}
                    >
                      {ctaText} <ChevronRight className="w-3.5 h-3.5" />
                    </motion.a>
                  )}
                </div>

                {/* Floating Trust Badge Layer (As requested by user screenshot) */}
                {showFloatingBadge && (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute bottom-5 left-5 z-20 bg-[#070a13]/75 border border-white/10 rounded-2xl p-3 flex items-center gap-3 backdrop-blur-md shadow-2xl max-w-[180px]"
                  >
                    <div className="bg-white/10 w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-inner">
                      {badgeIcon === 'rocket' ? '🚀' : badgeIcon === 'star' ? '⭐' : badgeIcon === 'shield' ? '🛡️' : '❤️'}
                    </div>
                    <div className="text-left flex flex-col">
                      <span className="text-xs font-bold text-white leading-tight">{badgeTitle}</span>
                      <span className="text-[9px] text-gray-400">{badgeSubtitle}</span>
                    </div>
                  </motion.div>
                )}

                {/* Customer Count / Avatars Proof Badge (As requested by user screenshot) */}
                {showCustomerAvatars && (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute bottom-5 right-5 z-20 bg-[#070a13]/75 border border-white/10 rounded-2xl p-2.5 flex items-center gap-3 backdrop-blur-md shadow-2xl"
                  >
                    <div className="flex items-center -space-x-2">
                      <div className="w-6 h-6 rounded-full border border-gray-900 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/64/100/100')" }}></div>
                      <div className="w-6 h-6 rounded-full border border-gray-900 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/65/100/100')" }}></div>
                      <div className="w-6 h-6 rounded-full border border-gray-900 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/1012/100/100')" }}></div>
                    </div>
                    <div className="text-left flex flex-col">
                      <span className="text-xs font-bold text-white leading-tight">{customerCount}</span>
                      <span className="text-[8px] text-gray-400">{customerLabel}</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* BOTTOM PANEL: Generated Custom Liquid Code Box */}
          <div className="border-t border-white/10 bg-[#080808] flex flex-col h-[320px] relative z-20">
            {/* Code Tabs Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#050505] px-5 py-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('section')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider transition-all ${
                    activeCodeTab === 'section'
                      ? 'bg-white/10 text-white border border-white/20 shadow-md'
                      : 'text-white/50 hover:text-white border border-transparent'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" /> sections/vennix-hero.liquid
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('custom-liquid')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider transition-all ${
                    activeCodeTab === 'custom-liquid'
                      ? 'bg-white/10 text-white border border-white/20'
                      : 'text-white/50 hover:text-white border border-transparent'
                  }`}
                >
                  <Code className="w-3.5 h-3.5" /> Custom Liquid Block
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('guide')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold font-mono uppercase tracking-wider transition-all ${
                    activeCodeTab === 'guide'
                      ? 'bg-white/10 text-white border border-white/20'
                      : 'text-white/50 hover:text-white border border-transparent'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" /> Integration Guide
                </button>
              </div>

              {activeCodeTab !== 'guide' && (
                <button
                  type="button"
                  onClick={() => copyToClipboard(activeCodeTab === 'section' ? generateShopifySectionCode() : generateCustomLiquidCode())}
                  className="bg-white hover:bg-white/90 text-black font-extrabold text-[11px] px-4 py-2 rounded uppercase tracking-wider flex items-center gap-2 shadow-lg transition active:scale-95"
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied Code!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Code
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Code output area / editor */}
            <div className="flex-1 p-5 overflow-auto bg-[#050505] font-mono text-[11px] text-white/80 leading-relaxed custom-scrollbar select-all">
              {activeCodeTab === 'section' ? (
                <pre className="text-white/95 select-text">
                  <code>{generateShopifySectionCode()}</code>
                </pre>
              ) : activeCodeTab === 'custom-liquid' ? (
                <pre className="text-white/95 select-text">
                  <code>{generateCustomLiquidCode()}</code>
                </pre>
              ) : (
                <div className="space-y-4 max-w-2xl font-sans text-white/95 select-text p-2">
                  <div className="flex gap-3 items-start bg-white/5 border border-white/10 p-4 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-1 font-sans">Elite Front-End Standard Implementation</h4>
                      <p className="text-xs text-white/60 leading-relaxed font-light">
                        This Custom Liquid block and Theme Section schema have been written specifically to support custom heights, safe CSS overrides, mobile-first alignment, and modern high-contrast overlay buffers.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider font-mono">How to install as a Section:</h5>
                    <ol className="list-decimal list-inside text-xs space-y-2 pl-2 text-white/60">
                      <li>Log in to your <strong>Shopify Admin</strong> dashboard.</li>
                      <li>Go to <strong>Online Store</strong> → <strong>Themes</strong> → click <strong>Edit Code</strong> (under Actions/Three dots).</li>
                      <li>In the sidebar, scroll down to <strong>Sections</strong> and click <strong>Add a new section</strong>.</li>
                      <li>Name it <code className="bg-white/10 text-white px-1.5 py-0.5 rounded text-[10px] font-mono">vennix-hero.liquid</code>.</li>
                      <li>Delete any template code, paste the complete code from the <strong>sections/vennix-hero.liquid</strong> tab above, and hit <strong>Save</strong>.</li>
                      <li>Open the <strong>Theme Customizer</strong>. You can now add the &quot;Vennix Hero Video&quot; section directly to any page!</li>
                    </ol>
                  </div>

                  <div className="space-y-2 pt-4">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider font-mono">How to use as Custom Liquid Block:</h5>
                    <ol className="list-decimal list-inside text-xs space-y-2 pl-2 text-white/60">
                      <li>In your Shopify Page Customizer, click <strong>Add section</strong> and select <strong>Custom Liquid</strong>.</li>
                      <li>Paste the entire block from the <strong>Custom Liquid Block</strong> tab above.</li>
                      <li>Save and preview! The script handles modern background loop parameters natively.</li>
                    </ol>
                  </div>
                </div>
              )}
            </div>
          </div>

        </section>

      </main>
    </div>
  );
}
