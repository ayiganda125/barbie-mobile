import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SLIDES = [
  {
    id: 0,
    eyebrow: "Welcome to atis",
    title: "Attendance Tracking via Identity Scanning",
    description:
      "A faster and cleaner way to record attendance using identity-based scanning.",
    metricLabel: "Daily check-ins",
    metricValue: "1,284",
  },
  {
    id: 1,
    eyebrow: "Quick scanning",
    title: "Scan school IDs in seconds",
    description:
      "Guide students and staff through a smooth scanning flow with less waiting and fewer manual errors.",
    metricLabel: "Average scan time",
    metricValue: "2.1s",
  },
  {
    id: 2,
    eyebrow: "Verified attendance",
    title: "Secure logs for administrators",
    description:
      "Capture accurate records, confirm identity, and keep attendance ready for review.",
    metricLabel: "Attendance accuracy",
    metricValue: "98.4%",
  },
];

function PrimaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryButton,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={styles.secondaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function LogoCard() {
  return (
    <View style={styles.logoOuter}>
      <Image
        source={require("../../../assets/images/atis-logo.png")}
        resizeMode="cover"
        style={styles.logoImage}
      />
    </View>
  );
}

function SlideArtwork({
  step,
  metricLabel,
  metricValue,
}: {
  step: number;
  metricLabel: string;
  metricValue: string;
}) {
  if (step === 0) {
    return (
      <View style={styles.artCard}>
        <View style={styles.artHeaderRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SMART CHECK-IN</Text>
          </View>
        </View>

        <View style={styles.whitePanel}>
          <View style={styles.panelRow}>
            <View style={styles.panelIconCircle}>
              <Text style={styles.panelIconText}>ID</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.lineLg} />
              <View style={styles.lineSm} />
            </View>
          </View>

          <View style={styles.grid3}>
            {Array.from({ length: 9 }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.gridCell,
                  index % 3 === 0
                    ? styles.gridCellDark
                    : index % 2 === 0
                      ? styles.gridCellMid
                      : styles.gridCellLight,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>{metricLabel}</Text>
          <Text style={styles.metricValue}>{metricValue}</Text>
        </View>
      </View>
    );
  }

  if (step === 1) {
    return (
      <View style={styles.artCard}>
        <View style={styles.scannerSurface}>
          <View style={styles.scannerFrame}>
            <View style={styles.idCard}>
              <View style={styles.idTopRow}>
                <View style={styles.avatarCircle} />
                <View style={{ flex: 1 }}>
                  <View style={styles.lineLg} />
                  <View style={styles.lineSm} />
                </View>
              </View>

              <View style={styles.qrGrid}>
                {Array.from({ length: 16 }).map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.qrCell,
                      index % 3 === 0
                        ? styles.gridCellDark
                        : styles.gridCellMid,
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipLabel}>SCANNER TIP</Text>
          <Text style={styles.tipText}>
            Keep the ID inside the guide frame and avoid glare for faster
            recognition.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.artCard}>
      <View style={styles.whitePanel}>
        <Text style={styles.summaryLabel}>ATTENDANCE SUMMARY</Text>

        {["Identity verified", "Time-in recorded", "Synced to database"].map(
          (item) => (
            <View key={item} style={styles.checkRow}>
              <View style={styles.checkIcon}>
                <Text style={styles.checkIconText}>✓</Text>
              </View>
              <Text style={styles.checkText}>{item}</Text>
            </View>
          ),
        )}

        <View style={styles.metricFooterCard}>
          <Text style={styles.metricFooterLabel}>{metricLabel}</Text>
          <Text style={styles.metricFooterValue}>{metricValue}</Text>
        </View>
      </View>
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const isLast = step === SLIDES.length - 1;

  const scrollTo = (index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setStep(index);
  };

  const handleSecondary = () => {
    if (step === 0) {
      scrollTo(SLIDES.length - 1);
      return;
    }
    scrollTo(Math.max(0, step - 1));
  };

  const handlePrimary = () => {
    if (isLast) {
      router.push("/(auth)/login");
      return;
    }
    scrollTo(Math.min(SLIDES.length - 1, step + 1));
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#08160d" />

      <View style={styles.screen}>
        <View style={styles.bgOrbTop} />
        <View style={styles.bgOrbBottom} />

        <View style={styles.headerRow}>
          <Text style={styles.brandText}>ATIS</Text>
          <View style={styles.progressPill}>
            <Text style={styles.progressPillText}>
              {String(step + 1).padStart(2, "0")} /{" "}
              {String(SLIDES.length).padStart(2, "0")}
            </Text>
          </View>
        </View>

        <FlatList
          ref={flatListRef}
          data={SLIDES}
          keyExtractor={(item) => String(item.id)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          decelerationRate="fast"
          onMomentumScrollEnd={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
            );
            setStep(index);
          }}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
          style={styles.flatList}
          renderItem={({ item }) => (
            <View style={styles.slideContainer}>
              <View style={styles.textSection}>
                <LogoCard />

                <View style={styles.eyebrowChip}>
                  <Text style={styles.eyebrowText}>{item.eyebrow}</Text>
                </View>

                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>

              <View style={styles.artworkSection}>
                <SlideArtwork
                  step={item.id}
                  metricLabel={item.metricLabel}
                  metricValue={item.metricValue}
                />
              </View>
            </View>
          )}
        />

        <View style={styles.footer}>
          <View style={styles.paginationRow}>
            {SLIDES.map((item, index) => (
              <Pressable
                key={item.id}
                onPress={() => scrollTo(index)}
                style={[
                  styles.dot,
                  index === step ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>

          <View style={styles.buttonRow}>
            <View style={styles.secondaryButtonWrap}>
              <SecondaryButton
                label={step === 0 ? "Skip" : "Back"}
                onPress={handleSecondary}
              />
            </View>
            <View style={styles.primaryButtonWrap}>
              <PrimaryButton
                label={isLast ? "Get Started" : "Next"}
                onPress={handlePrimary}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#08160d",
  },
  screen: {
    flex: 1,
    backgroundColor: "#1c5f2b",
    paddingTop: (StatusBar.currentHeight ?? 0) + 12,
    paddingBottom: 20,
    overflow: "hidden",
  },
  flatList: {
    flex: 1,
  },
  slideContainer: {
    width: SCREEN_WIDTH,
    flex: 1,
    paddingHorizontal: 20,
  },
  textSection: {
    alignItems: "center",
    paddingTop: 8,
  },
  artworkSection: {
    flex: 1,
    justifyContent: "center",
  },
  bgOrbTop: {
    position: "absolute",
    top: -80,
    right: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  bgOrbBottom: {
    position: "absolute",
    bottom: 60,
    left: -70,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "rgba(174, 236, 129, 0.18)",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  brandText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  progressPill: {
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 100,
  },
  progressPillText: {
    color: "rgba(255,255,255,0.92)",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  content: {
    alignItems: "center",
  },
  logoOuter: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginTop: 0,
  },
  logoImage: {
    width: "100%",
    height: "100%",
    marginTop: 4,
    padding: 0,
  },
  eyebrowChip: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.14)",
  },
  eyebrowText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  title: {
    marginTop: 10,
    color: "#ffffff",
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "800",
    textAlign: "center",
    paddingHorizontal: 8,
  },
  description: {
    marginTop: 8,
    color: "rgba(255,255,255,0.82)",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  artCard: {
    width: "100%",
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.13)",
    padding: 12,
    flex: 1,
  },
  artHeaderRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 14,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.22)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 100,
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  whitePanel: {
    borderRadius: 18,
    backgroundColor: "#ffffff",
    padding: 12,
    flex: 1,
  },
  panelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  panelIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#e3f3db",
    alignItems: "center",
    justifyContent: "center",
  },
  panelIconText: {
    color: "#2f8f3a",
    fontWeight: "800",
    fontSize: 15,
  },
  lineLg: {
    width: "64%",
    height: 10,
    borderRadius: 100,
    backgroundColor: "#d7edd0",
  },
  lineSm: {
    marginTop: 8,
    width: "40%",
    height: 7,
    borderRadius: 100,
    backgroundColor: "#edf7e8",
  },
  grid3: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridCell: {
    width: "31%",
    aspectRatio: 1.2,
    borderRadius: 14,
    marginBottom: 6,
  },
  gridCellDark: {
    backgroundColor: "#2c7d33",
  },
  gridCellMid: {
    backgroundColor: "#72c94c",
  },
  gridCellLight: {
    backgroundColor: "#bce991",
  },
  metricCard: {
    marginTop: 10,
    borderRadius: 18,
    backgroundColor: "#2f8f3a",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  metricLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 12,
    fontWeight: "600",
  },
  metricValue: {
    marginTop: 2,
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },
  scannerSurface: {
    borderRadius: 18,
    backgroundColor: "#f5ffef",
    padding: 12,
    flex: 1,
  },
  scannerFrame: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#62b946",
    backgroundColor: "#eaf8dd",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  idCard: {
    width: "88%",
    borderRadius: 18,
    backgroundColor: "#ffffff",
    padding: 12,
  },
  idTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#dff2d4",
  },
  qrGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  qrCell: {
    width: "22%",
    aspectRatio: 1,
    borderRadius: 6,
    marginBottom: 7,
  },
  tipCard: {
    marginTop: 10,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.96)",
    padding: 12,
  },
  tipLabel: {
    color: "#4c9737",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  tipText: {
    marginTop: 8,
    color: "#25502d",
    fontSize: 14,
    lineHeight: 20,
  },
  summaryLabel: {
    color: "#4c9737",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 14,
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#edf4e7",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 8,
  },
  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#e5f4de",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkIconText: {
    color: "#2f8f3a",
    fontWeight: "800",
  },
  checkText: {
    color: "#244a2c",
    fontSize: 14,
    fontWeight: "600",
  },
  metricFooterCard: {
    marginTop: 6,
    borderRadius: 18,
    backgroundColor: "#2f8f3a",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  metricFooterLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 12,
  },
  metricFooterValue: {
    marginTop: 2,
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
  },
  footer: {
    marginTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 20,
  },
  paginationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: {
    width: 24,
    backgroundColor: "#ffffff",
  },
  dotInactive: {
    width: 8,
    backgroundColor: "rgba(255,255,255,0.36)",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  secondaryButtonWrap: {
    flex: 0.9,
  },
  primaryButtonWrap: {
    flex: 1.2,
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    backgroundColor: "#ffffff",
    elevation: 2,
  },
  primaryButtonText: {
    color: "#1e5e2c",
    fontWeight: "800",
    fontSize: 16,
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  secondaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
});
