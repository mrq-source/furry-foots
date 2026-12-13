import {defineField, defineType} from 'sanity'

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Pet room photo',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'objectPosition',
      title: 'Image position',
      type: 'string',
      initialValue: 'center',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Sort order',
      name: 'sortOrder',
      by: [{field: 'sortOrder', direction: 'asc'}, {field: '_createdAt', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'alt',
      media: 'image',
      subtitle: 'sortOrder',
    },
  },
})
