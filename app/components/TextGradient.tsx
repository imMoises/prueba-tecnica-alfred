type TextGradientProps = {
    text: string
    className?: string    
}

const TextGradient = ({text, className}: TextGradientProps) => {
  return (
    <p className={`bg-linear-to-r from-blue-primary to-blue-celeste bg-clip-text text-transparent font-bold text-4xl ${className}`}>
        {text}
    </p>
  )
}

export default TextGradient