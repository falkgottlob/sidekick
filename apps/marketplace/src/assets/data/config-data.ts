export const pageConfig = {
  fieldMappings: {
    icon: "icon",
    logo: "logo",
    summary: "summary",
    description: "description",
    video: "video-url",
    images: "images",
    categories: "categories",
    author: "author",
    gallery: "gallery"
  },
  appListPage: [
    {
      name: "Commure Sidekick",
      description: "Complement everyday workflows with Sidekick Apps",
      type: "search"
    },
    {
      name: "Featured",
      description: "",
      type: "featured-apps",
      filter: '{"attributes.featured": "yes"}',
      filterId: "collections",
      valueId: "featured",
      sort: "{randomize: 1}"
    }
  ]
};
