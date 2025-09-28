import React, { useEffect, useState } from "react";
import {
  View,
  Image,
  ImageBackground,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Linking,
  FlatList,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useRoute } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";
import { fetchListingDetailsBySlug } from "@/api/listings";
import type { ListingDetail } from "@/types";
import { useLocationDictionaries } from "@/hooks/useLocationDictionaries";
import MapWebView from "@/components/MapWebView";

import {
  Chip,
  RatingStars,
  SectionTitle,
  Divider,
  Row,
  Segments,
  SocialIcons,
  PillRow,
  Gallery,
  ReviewList,
} from "@/components/listingDetail";

import { calcPriceRange, isAlwaysOpen } from "@/utills/lisiting";
import { listingDetailStyles as s } from "./styles/ListingDetailStyles";
import { useAuth } from "@/context/AuthContext";

import { useFavoritesStore } from "@/store/useFavoritesStore";

type ParamList = { ListingDetail: { slug: string; id?: number } };

export default function ListingDetailScreen() {
  const { params } = useRoute<RouteProp<ParamList, "ListingDetail">>();
  const { slug, id } = params;
  const { theme } = useTheme();
  const { cityMap, countryMap } = useLocationDictionaries();
  const { user, isLoggedIn } = useAuth();
  const { favorites, fetchAll, toggleFavorite } = useFavoritesStore();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["listing-detail", slug],
    queryFn: () => fetchListingDetailsBySlug(slug),
  });

  const [tab, setTab] = useState<"Description" | "Location" | "Additional">(
    "Description"
  );

  useEffect(() => {
    if (isLoggedIn) {
      fetchAll();
    }
    console.log(favorites);
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView
        style={[
          s.container,
          { justifyContent: "center", alignItems: "center",backgroundColor: theme.colors.bg },
          
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <ThemedText style={{ marginTop: 8, color: theme.colors.textMuted }}>
          Loading details…
        </ThemedText>
      </SafeAreaView>
    );
  }
  if (isError || !data) {
    return (
      <SafeAreaView
        style={[
          s.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ThemedText style={{ marginBottom: 12 }}>
          Failed to load listing.
        </ThemedText>
        <Pressable
          onPress={() => refetch()}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.primary,
          }}
        >
          <ThemedText style={{ color: theme.colors.buttonPrimaryText }}>
            Retry
          </ThemedText>
        </Pressable>
      </SafeAreaView>
    );
  }

  const listing = data as ListingDetail;

  // ----- Derived fields -----
  const cityName = listing.city_id ? cityMap[listing.city_id] : "";
  const countryName = listing.country_id ? countryMap[listing.country_id] : "";
  const locationText = [
    listing.address,
    [cityName, countryName].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join(" • ");

  const hero =
    listing.thumbnail || "https://picsum.photos/seed/listing/1200/800";
  const createdAt =
    (listing.created_at && new Date(listing.created_at).toLocaleDateString()) ||
    "—";
  const rating = Number(listing.average_rating ?? 0);
  const ratingDisplay =
    listing.average_rating == null ? "No ratings yet" : rating.toFixed(2);

  const phones = [listing.phone, listing.whatsapp_number].filter(
    Boolean
  ) as string[];
  const socialUrls = (listing.get_social_info || [])
    .map((s) => s.social_url)
    .filter(Boolean) as string[];

  const gallery = (listing.listing_images || [])
    .map((g) => g.listing_image)
    .filter(Boolean);

  const priceRange =
    (listing.get_products?.length
      ? calcPriceRange(
          listing.get_products.map((p) => Number(p.product_price || NaN))
        )
      : undefined) || undefined;

  const isFavorited = favorites.some((fav) => fav.listing_id === id);

  console.log(isFavorited);

  return (
    <SafeAreaView
      style={[s.container, { backgroundColor: theme.colors.bg }]}
      edges={["bottom"]}
    >
      <ScrollView contentContainerStyle={s.scrollContent}>
        {/* HEADER */}
        <ImageBackground source={{ uri: hero }} style={s.headerImage}>
          <View style={s.headerOverlay}>
            <Text style={s.headerTitle}>{listing.title}</Text>

            <View style={s.headerMetaRow}>
              <Text style={{ color: "white" }}>{createdAt}</Text>
              <RatingStars value={rating} />
              <Text style={{ color: "white", fontWeight: "700" }}>
                {ratingDisplay}
              </Text>
            </View>

            <View style={s.chipRow}>
              <Chip
                icon={isFavorited ? "heart" : "heart-outline"}
                label={isFavorited ? "Saved" : "Save"}
                onPress={async () => {
                  if (!isLoggedIn) {
                    Toast.show({
                      type: "error",
                      text1: "Please login first",
                      text2: "You need to be logged in to save favourites.",
                    });
                    return;
                  }
                  await toggleFavorite(listing);
                  Toast.show({
                    type: "success",
                    text1: isFavorited
                      ? "Removed from favourites"
                      : "Added to favourites",
                    text2: `${listing.title} has been ${
                      isFavorited ? "removed" : "saved"
                    }.`,
                  });
                }}
              
              />
            </View>
          </View>
        </ImageBackground>

        {/* BODY */}
        <View style={s.body}>
          {gallery.length > 0 && <Gallery images={gallery} />}
          <Divider />

          {locationText ? (
            <Row icon="location-outline" text={locationText} />
          ) : null}
          {phones.length > 0 && (
            <Row
              icon="call-outline"
              text={phones[0]}
              onPress={() =>
                Linking.openURL(`tel:${String(phones[0]).replace(/\s/g, "")}`)
              }
            />
          )}

          <Divider />

          {socialUrls.length > 0 && (
            <>
              <SocialIcons urls={socialUrls} />
              <Divider />
            </>
          )}

          {priceRange && (
            <>
              <PillRow
                icon="shield-outline"
                title="Pricing"
                value={priceRange}
              />
              <Divider />
            </>
          )}

          {isAlwaysOpen(listing) && (
            <>
              <PillRow icon="alarm-outline" title="Always Open" />
              <Divider />
            </>
          )}

          {/* Tabs */}
          <Segments value={tab} onChange={setTab} />

          <View style={{ paddingVertical: 14 }}>
            {tab === "Description" && (
              <>
                <SectionTitle>Description</SectionTitle>
                <Text
                  style={{
                    color: theme.colors.text,
                    lineHeight: 22,
                    marginTop: 8,
                  }}
                >
                  {listing.description || "No description."}
                </Text>
              </>
            )}

            {tab === "Location" && (
              <>
                <SectionTitle>Location</SectionTitle>
                <Text style={{ color: theme.colors.text, marginVertical: 8 }}>
                  {locationText || "—"}
                </Text>

                {listing.lat && listing.long ? (
                  <MapWebView
                    latitude={Number(listing.lat)}
                    longitude={Number(listing.long)}
                    title={listing.title}
                  />
                ) : (
                  <View
                    style={[
                      s.mapPlaceholder,
                      {
                        backgroundColor: theme.colors.light.bg,
                        borderWidth: 1,
                        borderColor: theme.colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name="map-outline"
                      size={28}
                      color={theme.colors.light.inactive}
                    />
                    <Text
                      style={[
                        s.mapPlaceholderText,
                        { color: theme.colors.light.inactive },
                      ]}
                    >
                      Map not available
                    </Text>
                  </View>
                )}
              </>
            )}

            {tab === "Additional" && (
              <>
                <SectionTitle>Additional Information</SectionTitle>
                <View style={{ marginTop: 8, gap: 8 }}>
                  {listing.get_business_hour?.length ? (
                    listing.get_business_hour.map((h) => (
                      <Row
                        key={h.id}
                        icon="time-outline"
                        text={`${h.working_day}: ${h.start_time} - ${h.end_time}`}
                      />
                    ))
                  ) : (
                    <Row
                      icon="information-circle-outline"
                      text="Business hours not provided"
                    />
                  )}

                  {!!listing.email && (
                    <Row
                      icon="mail-outline"
                      text={listing.email}
                      onPress={() => Linking.openURL(`mailto:${listing.email}`)}
                    />
                  )}
                  {!!listing.current_url && (
                    <Row
                      icon="globe-outline"
                      text="Open Website"
                      onPress={() => Linking.openURL(listing.current_url!)}
                    />
                  )}
                </View>
              </>
            )}
          </View>

          {/* Products */}
          {listing.package?.is_product === 1 &&
            listing.get_products?.length > 0 && (
              <>
                <Divider />
                <SectionTitle>Products</SectionTitle>
                <FlatList
                  contentContainerStyle={{ marginTop: 10 }}
                  data={listing.get_products}
                  keyExtractor={(x) => String(x.id)}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
                  renderItem={({ item }) => (
                    <View
                      style={[
                        s.productCard,
                        {
                          borderRadius: theme.radius.md,
                          borderWidth: 1,
                          borderColor: theme.colors.border,
                          backgroundColor: theme.colors.surface,
                        },
                      ]}
                    >
                      <Image
                        source={{
                          uri:
                            item.product_thumbnail ||
                            "https://aroundmyanmar.com/assets/admin/img/default.png",
                        }}
                        style={s.productImage}
                      />
                      <View style={s.productBody}>
                        <ThemedText style={{ fontWeight: "600" }}>
                          {item.product_title || "Untitled product"}
                        </ThemedText>
                        <ThemedText style={{ color: theme.colors.textMuted }}>
                          {item.product_price
                            ? `₭ ${item.product_price}`
                            : "Price on request"}
                        </ThemedText>
                        {!!item.product_description && (
                          <ThemedText
                            numberOfLines={2}
                            style={{
                              color: theme.colors.textMuted,
                              fontSize: 12,
                            }}
                          >
                            {item.product_description}
                          </ThemedText>
                        )}
                      </View>
                    </View>
                  )}
                />
              </>
            )}

          {/* Reviews */}
          <Divider />
          <SectionTitle>Reviews</SectionTitle>
          <ReviewList
            reviews={listing.get_reviews}
            currentUser={user}
            listingId={listing.id}
            refetch={refetch}
          />

          {/* Footer meta */}
          <View style={s.footerRow}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={theme.colors.textMuted}
            />
            <ThemedText style={{ color: theme.colors.textMuted, fontSize: 12 }}>
              Added: {createdAt}
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
