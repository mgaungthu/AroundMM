import React, { useState } from "react";
import { View, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQueryClient } from "@tanstack/react-query";


import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";
import type { Review, User } from "@/types";
import { listingDetailStyles as s } from "@/screens/styles/ListingDetailStyles";
import { submitReview } from "@/api/listings";

interface Props {
  reviews?: Review[];
  currentUser?: User | null;
  listingId?: number;
  refetch: () => void;
}

export const ReviewList: React.FC<Props> = ({ reviews, currentUser, listingId, refetch }) => {
  const { theme } = useTheme();
  const queryClient = useQueryClient();

  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  // Pagination state
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const hasReviewed =
    currentUser && reviews?.some((r) => r.user_id === currentUser.id);

  const canSubmitReview = currentUser?.id && !hasReviewed;

const handleSubmit = async () => {
  if (!comment.trim()) return;
  setSubmitting(true);
  
  try {
    await submitReview(listingId, rating, comment.trim());
    refetch();
    setComment("");
    setRating(0);
  } catch(e) {
    console.log(e)
  }finally {
    setSubmitting(false);
  }
};

  // ⭐ reusable star component
  const renderStars = () => {
    return (
      <View style={{ flexDirection: "row", marginVertical: 8 }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable
            key={star}
            onPress={() => setRating(star)}
            style={{ marginHorizontal: 2 }}
          >
            <Ionicons
              name={star <= rating ? "star" : "star-outline"}
              size={24}
              color={theme.colors.primary}
            />
          </Pressable>
        ))}
      </View>
    );
  };

  // … keep your existing code above

  // Compute visible reviews for pagination
  const visibleReviews = reviews?.slice(0, page * pageSize) ?? [];

  return (
    <View style={{ marginTop: 8 }}>
      {visibleReviews.map((r, i) => (
        <View
          key={r.id ?? i}
          style={[s.reviewItem, { borderColor: theme.colors.border }]}
        >
          <View style={s.reviewUserRow}>
            <Ionicons
              name="person-circle-outline"
              size={18}
              color={theme.colors.text}
            />
            <ThemedText style={{ fontWeight: "600" }}>
              {r.username ?? "Anonymous"}
            </ThemedText>
          </View>
          <View style={s.reviewCommentRow}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={16}
              color={theme.colors.textMuted}
            />
            <ThemedText style={{ color: theme.colors.textMuted }}>
              {r.review}
            </ThemedText>
          </View>
          {/* if backend supports rating, show stars for review */}
          {r.rating && (
            <View style={{ flexDirection: "row", marginTop: 4 }}>
              {[...Array(5)].map((_, idx) => (
                <Ionicons
                  key={idx}
                  name={idx < r.rating ? "star" : "star-outline"}
                  size={16}
                  color={theme.colors.primary}
                />
              ))}
            </View>
          )}
        </View>
      ))}

      {/* Load more button for pagination */}
      {reviews && visibleReviews.length < reviews.length && (
        <Pressable
          onPress={() => setPage((p) => p + 1)}
          style={({ pressed }) => [
            {
              marginTop: 12,
              padding: 10,
              backgroundColor: pressed
                ? theme.colors.primary + "cc"
                : theme.colors.primary,
              borderRadius: 4,
              alignItems: "center",
            },
          ]}
        >
          <ThemedText style={{ color: theme.colors.buttonPrimaryText }}>
            Load more
          </ThemedText>
        </Pressable>
      )}

      {/* Review form */}
      {canSubmitReview && (
        <View style={{ marginTop: 8 }}>
          {renderStars()}
          <TextInput
            style={[
              s.reviewCommentRow,
              {
                borderColor: theme.colors.border,
                borderWidth: 1,
                padding: 8,
                borderRadius: 4,
                color: theme.colors.text,
              },
            ]}
            placeholder="Write your review..."
            placeholderTextColor={theme.colors.textMuted}
            value={comment}
            onChangeText={setComment}
            editable={!submitting}
            multiline
          />
          <Pressable
            onPress={handleSubmit}
            disabled={submitting || !comment.trim() || rating === 0}
            style={({ pressed }) => [
              {
                marginTop: 8,
                padding: 10,
                backgroundColor: pressed
                  ? theme.colors.primary + "cc"
                  : theme.colors.primary,
                borderRadius: 4,
                alignItems: "center",
              },
              (submitting || !comment.trim() || rating === 0) && {
                backgroundColor: theme.colors.border,
              },
            ]}
          >
            <ThemedText style={{ color: theme.colors.buttonPrimaryText }}>
              {submitting ? "Submitting..." : "Submit Review"}
            </ThemedText>
          </Pressable>
        </View>
      )}
    </View>
  );
};
