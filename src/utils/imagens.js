const imagens = import.meta.glob(
    '../assets/imagens/produtos/**/*.{jpg,jpeg,png,webp}',
    {
        eager: true,
        import: 'default'
    }
)

export default imagens

