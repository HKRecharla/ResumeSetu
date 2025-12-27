import { Check, Star, Crown } from 'lucide-react'

function PlanCard({
  plan,
  isSelected = false,
  onSelect,
  showPopularBadge = false,
  className = '',
  disabled = false
}) {
  const handleClick = () => {
    if (!disabled && onSelect) {
      onSelect(plan)
    }
  }

  const formatPrice = (price, currency = 'INR') => {
    switch (currency) {
      case 'INR':
        return `₹${price}`
      case 'USD':
        return `$${price}`
      default:
        return `${currency} ${price}`
    }
  }

  return (
    <div
      className={`
        relative border rounded-xl p-6 transition-all duration-200 cursor-pointer
        ${isSelected
          ? 'border-blue-500 bg-blue-50 shadow-lg'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      onClick={handleClick}
    >
      {/* Popular Badge */}
      {showPopularBadge && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <Star className="w-3 h-3" />
            MOST POPULAR
          </div>
        </div>
      )}

      {/* Premium Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Crown className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
            <p className="text-sm text-gray-500">{plan.description}</p>
          </div>
        </div>

        {isSelected && (
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Pricing */}
      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-900">
            {formatPrice(plan.price, plan.currency)}
          </span>
          <span className="text-gray-500 text-sm">one-time</span>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          Lifetime access • No recurring fees
        </p>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 text-sm">What you get:</h4>
        <div className="space-y-2">
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-4 h-4 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-3 h-3 text-green-600" />
              </div>
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Savings/Value */}
      {plan.savings && (
        <div className="mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">💰</span>
            </div>
            <span className="text-sm text-green-800 font-medium">{plan.savings}</span>
          </div>
        </div>
      )}

      {/* Selection indicator */}
      <div className={`
        absolute inset-0 rounded-xl pointer-events-none transition-all duration-200
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
      `} />
    </div>
  )
}

export default PlanCard