import { useState } from 'react';
import { useComment } from '../hooks/useComment';

const CommentForm = ({ onClose, idusuario, idgafa}) => {
    const [commentario, setCommentario] = useState('');
    const { addComment } = useComment();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // llamada a la Api
        await addComment(idusuario, idgafa, commentario);
        onClose();
    };

    return (
        <div>
            <h2 className="bg-secondary text-white text-center mb-4 p-1">New Comment</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group mb-2">
                    <label htmlFor="commentario">Comment:</label>
                    <input
                        className="form-control"
                        type="text"
                        id="commentario"
                        value={commentario}
                        onChange={(e) => setCommentario(e.target.value)}
                        required
                    />
                </div>
                <div className="d-flex justify-content-end">
                    <button type="submit" className="btn btn-secondary fs-5">Comentar</button>
                </div>
            </form>
        </div>
    );
};

export default CommentForm;
