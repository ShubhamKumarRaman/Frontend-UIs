import React from 'react'
import { Link } from 'react-router-dom'
import { excerpt, formatDate } from '../utils/formatDate'

const ArticleCard = ({ article }) => {
    return (
        <Link
            to={`/articles/${article._id || article.id}`}
            className='block bg-white rounded-lg shadow hover:shadow-md transition p-5 border border-gray-100'
        >
            <h2 className='text-lg font-semibold text-gray-900 mb-1'>
                {article.title}
            </h2>
            <p className='text-sm text-gray-600 mb-3 line-clamp-2'>
                {excerpt(article.content)}
            </p>

            <div className='flex flex-wrap items-center gap-2 mb-3'>
                {article.tags?.map((tag) => (
                    <span
                        key={tag}
                        className='text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full'
                    >
                        #{tag}
                    </span>
                ))}
            </div>

            <div className='flex items-center justify-between text-xs text-gray-500'>
                <span>By {article.author || "Unkown"}</span>
                <span>{formatDate(article.createdAt)}</span>
            </div>
        </Link>
    )
}

export default ArticleCard
