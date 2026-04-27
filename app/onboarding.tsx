import { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../src/store/authStore';
import { Colors } from '../src/constants/Colors';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    key: 'dashboard',
    image: require('../assets/onboarding/dashboard.png'),
    headline: 'Your Store at a Glance',
    subtitle: 'Track active offers, customer reach, and monthly growth — all from one dashboard.',
  },
  {
    key: 'create',
    image: require('../assets/onboarding/create-offer.png'),
    headline: 'Create Offers in Seconds',
    subtitle: 'Pick a product, set the discount, and generate a beautiful promotion with one tap.',
  },
  {
    key: 'preview',
    image: require('../assets/onboarding/offer-preview.png'),
    headline: 'Preview Before You Send',
    subtitle: 'See exactly how customers will view your offer on WhatsApp before hitting send.',
  },
  {
    key: 'share',
    image: require('../assets/onboarding/share-whatsapp.png'),
    headline: 'Share on WhatsApp Instantly',
    subtitle: 'Send personalised offers to your customer list directly through WhatsApp.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLast = activeIndex === SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      handleFinish();
    } else {
      const next = activeIndex + 1;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setActiveIndex(next);
    }
  };

  const handleSkip = async () => {
    handleFinish();
  };

  const handleFinish = async () => {
    await completeOnboarding();
    router.replace('/login');
  };

  const handleScroll = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  // Image container height: 58% of screen height
  const imageHeight = height * 0.58;

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip button */}
      {!isLast && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={{ flex: 1 }}
      >
        {SLIDES.map((slide) => (
          <View key={slide.key} style={[styles.slide, { width }]}>
            {/* Phone mockup image */}
            <View style={[styles.imageWrapper, { height: imageHeight }]}>
              <Image
                source={slide.image}
                style={styles.slideImage}
                resizeMode="contain"
              />
            </View>

            {/* Text content */}
            <View style={styles.textBlock}>
              <Text style={styles.headline}>{slide.headline}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom: dots + button */}
      <View style={styles.bottomBar}>
        {/* Dots */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* CTA button */}
        <TouchableOpacity
          style={[styles.ctaBtn, isLast && styles.ctaBtnLast]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>
            {isLast ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLowest ?? '#f9f9f9',
  },
  skipBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 16,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  skipText: {
    fontFamily: 'Manrope_500Medium',
    fontSize: 14,
    color: Colors.onSurfaceVariant ?? '#666',
  },
  slide: {
    flex: 1,
    alignItems: 'center',
  },
  imageWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 16,
  },
  slideImage: {
    width: '72%',
    height: '100%',
    borderRadius: 20,
    // Subtle drop shadow on the mockup
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 20,
      },
    }),
  },
  textBlock: {
    paddingHorizontal: 28,
    paddingTop: 20,
    alignItems: 'center',
  },
  headline: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 22,
    color: Colors.onSurface ?? '#1a1a1a',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 30,
  },
  subtitle: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 14,
    color: Colors.onSurfaceVariant ?? '#666',
    textAlign: 'center',
    lineHeight: 21,
  },
  bottomBar: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 8,
    gap: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary ?? '#00643a',
  },
  dotInactive: {
    width: 8,
    backgroundColor: Colors.outlineVariant ?? '#ccc',
  },
  ctaBtn: {
    backgroundColor: Colors.primary ?? '#00643a',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaBtnLast: {
    backgroundColor: Colors.primary ?? '#00643a',
  },
  ctaText: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 16,
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});
