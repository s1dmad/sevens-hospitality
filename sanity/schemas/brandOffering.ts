import { defineType, defineField } from 'sanity'

export const brandOffering = defineType({
  name: 'brandOffering',
  title: 'Brand Offering',
  type: 'document',
  fields: [
    defineField({
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: [{ type: 'product' }],
    }),
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'brandLogo',
      title: 'Brand Logo',
      type: 'image',
    }),
    defineField({
      name: 'priceMin',
      title: 'Minimum Price',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceMax',
      title: 'Maximum Price',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Sevens Rating',
      type: 'number',
      description: '1 to 5 stars. Assigned internally.',
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: 'notes',
      title: 'Notes',
      type: 'text',
      description: 'e.g. Premium ceramic cartridge, 5-year warranty',
    }),
    defineField({
      name: 'image',
      title: 'Brand Specific Image',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
})
