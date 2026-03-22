import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Star, Send, ArrowLeft, Menu, MessageCircle } from "lucide-react";

export default function CustomerFeedback() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      navigate("/customer");
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="text-center max-w-md w-full">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Thank You!
          </h2>
          <p className="text-slate-600 mb-6">
            Your feedback helps us improve our service. We appreciate your time!
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate("/customer")}
            className="w-full"
          >
            Back to Menu
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4 flex items-center gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate("/customer")}
        >
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Share Your Feedback
          </h1>
          <p className="text-xs text-slate-500">Help us improve</p>
        </div>
      </div>

      {/* Feedback Form */}
      <div className="p-4 space-y-6 pb-32">
        <Card>
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            How was your experience?
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Star Rating */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-4">
                Rate us (1-5 stars):
              </label>
              <div className="flex gap-3 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={40}
                      className={`${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-sm text-slate-600 text-center">
                  {rating} out of 5 stars
                </p>
              )}
            </div>

            {/* Rating Details */}
            {rating > 0 && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">
                  {rating <= 2
                    ? "We're sorry to hear that. Please tell us how we can improve."
                    : rating === 3
                    ? "Thank you for your feedback. We're always looking to improve."
                    : "Great to hear you enjoyed your experience!"}
                </p>
              </div>
            )}

            {/* Comment Box */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Additional Comments (Optional):
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us more about your experience..."
                rows={5}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-slate-500 mt-2">
                {comment.length}/500 characters
              </p>
            </div>

            {/* Submit Button */}
            <Button
              variant="primary"
              size="lg"
              type="submit"
              className="w-full"
              disabled={rating === 0}
            >
              <Send size={18} />
              Submit Feedback
            </Button>
          </form>
        </Card>

        {/* Tips */}
        <Card>
          <h3 className="font-semibold text-slate-900 mb-3">
            Feedback Tips:
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>✓ Be specific about what you liked or disliked</li>
            <li>✓ Mention dish names if commenting on food</li>
            <li>✓ Share suggestions for improvement</li>
            <li>✓ Tell us about our service and ambiance</li>
          </ul>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex gap-2 p-4">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer")}
        >
          <Menu size={16} />
          Menu
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer/ai")}
        >
          <MessageCircle size={16} />
          AI Help
        </Button>
        <Button
          variant="primary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer/feedback")}
        >
          <Star size={16} />
          Feedback
        </Button>
      </div>
    </div>
  );
}
