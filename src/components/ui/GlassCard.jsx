export default function GlassCard({ className = '', children, ...rest }) {
  return (
    <div className={`glass gradient-border rounded-3xl ${className}`} {...rest}>
      {children}
    </div>
  )
}
