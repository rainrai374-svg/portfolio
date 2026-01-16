import mongoose, { Document, Schema } from 'mongoose';

export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  author: {
    name: string;
    email: string;
  };
  published: boolean;
  featured: boolean;
  readingTime: number;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  excerpt: {
    type: String,
    required: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: true
  },
  coverImage: {
    type: String,
    default: null
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  author: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    }
  },
  published: {
    type: Boolean,
    default: false
  },
  featured: {
    type: Boolean,
    default: false
  },
  readingTime: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  publishedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Index for better performance
BlogSchema.index({ published: 1, publishedAt: -1 });
BlogSchema.index({ tags: 1 });
BlogSchema.index({ featured: 1 });

// Pre-save middleware to generate slug and calculate reading time
BlogSchema.pre('save', function () {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const doc = this as any;
  
  if (doc.isModified('title') && !doc.slug) {
    doc.slug = doc.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  if (doc.isModified('content')) {
    // Calculate reading time (average 200 words per minute)
    const wordCount = doc.content.split(/\s+/).length;
    doc.readingTime = Math.ceil(wordCount / 200);
  }

  if (doc.isModified('published') && doc.published && !doc.publishedAt) {
    doc.publishedAt = new Date();
  }
});

export default mongoose.model<IBlog>('Blog', BlogSchema);
