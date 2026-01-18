import axiosInstance from '../api'

export interface DocumentCategory {
  _id: string
  name: string
}

export interface DocumentThumbnail {
  url: string
  publicId: string
}

export interface Document {
  _id: string
  title: string
  description: string
  category: DocumentCategory | null
  type: 'paid' | 'free'
  rating: number
  pages: number
  views: number
  thumbnail: DocumentThumbnail
  contentHtml: string
  contentImages: string[]
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface DocumentsResponse {
  success: boolean
  message: string
  data: {
    items: Document[]
    total: number
    page: number
    limit: number
  }
}

export interface CreateDocumentPayload {
  title: string
  description: string
  category: string
  type: 'paid' | 'free'
  contentHtml: string
  contentImages?: string[]
  thumbnail?: string
}

export interface GetDocumentsParams {
  page?: number
  limit?: number
  search?: string
  category?: string
  sort?: string
}

// Get all documents with pagination and filters
export const getDocuments = async (params: GetDocumentsParams = {}) => {
  const { page = 1, limit = 10, search = '', category = '', sort = '-createdAt' } = params
  const response = await axiosInstance.get<DocumentsResponse>('/documents', {
    params: {
      page,
      limit,
      search,
      category,
      sort,
    },
  })
  return response.data
}

// Create new document
export const createDocument = async (payload: CreateDocumentPayload) => {
  const response = await axiosInstance.post('/documents', payload)
  return response.data
}

// Get document by ID
export const getDocumentById = async (id: string) => {
  const response = await axiosInstance.get(`/documents/${id}`)
  return response.data
}

// Update document
export const updateDocument = async (id: string, payload: Partial<CreateDocumentPayload>) => {
  const response = await axiosInstance.put(`/documents/${id}`, payload)
  return response.data
}

// Delete document
export const deleteDocument = async (id: string) => {
  const response = await axiosInstance.delete(`/documents/${id}`)
  return response.data
}
