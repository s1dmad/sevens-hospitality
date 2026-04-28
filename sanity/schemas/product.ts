import { defineType, defineField } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'productCode',
      title: 'Product Code',
      type: 'string',
      description: 'Internal SKU / catalog code (e.g. AHD001). Shown on the product card and detail page.',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      description: 'Shown on the flip card back (~140 chars)',
    }),
    defineField({
      name: 'longDescription',
      title: 'Long Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'specs',
      title: 'Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'key', type: 'string', title: 'Key (e.g. Material)' },
            { name: 'value', type: 'string', title: 'Value' },
          ],
        },
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Highlight on the home page',
      initialValue: false,
    }),
    defineField({
      name: 'flags',
      title: 'Flags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Trending', value: 'trending' },
          { title: 'New', value: 'new' },
          { title: 'Bestseller', value: 'bestseller' },
          { title: 'Signature', value: 'signature' },
        ],
      },
    }),
    defineField({
      name: 'displaySize',
      title: 'Display Size',
      type: 'string',
      options: {
        list: [
          { title: 'Standard (1x1)', value: 'standard' },
          { title: 'Wide (2x1)', value: 'wide' },
          { title: 'Tall (1x2)', value: 'tall' },
          { title: 'Large (2x2)', value: 'large' },
        ],
      },
      initialValue: 'standard',
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Manual sort within category',
    }),
  ],
})
